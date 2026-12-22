
const express = require('express');
const cors = require('cors');
const { readFileSync } = require('node:fs');
const { randomUUID } = require('node:crypto');
const path = require('node:path');

const db = require('./database');
const { registerTrackingRoutes } = require('./tracking');

const app = express();
const DELIVERY_FEE = 50;

app.use(cors());
app.use(express.json());

function readMenu() {
  return JSON.parse(
    readFileSync(
      path.join(__dirname, 'menu.json'),
      'utf8'
    )
  );
}

function fail(status, code, message, extra = {}) {
  throw Object.assign(new Error(message), {
    status,
    code,
    extra,
  });
}

// Mock authentication
function requireUser(req, res, next) {
  const auth = req.get('Authorization');

  const user =
    auth === 'Bearer demo-token'
      ? 'demo-user'
      : auth === 'Bearer second-token'
        ? 'second-user'
        : null;

  if (!user) {
    return res.status(401).json({
      code: 'UNAUTHORIZED',
      error: 'Invalid demo token',
    });
  }

  req.customerId = user;
  next();
}

// Validate cart input
function normalize(body) {
  const { items, expectedTotal } = body || {};

  if (
    !Array.isArray(items) ||
    !items.length ||
    !Number.isSafeInteger(expectedTotal) ||
    expectedTotal < 0
  ) {
    fail(
      400,
      'INVALID_CART',
      'Cart is invalid or empty.'
    );
  }

  const seen = new Set();

  const lines = items.map((line) => {
    if (
      !line ||
      typeof line.menuItemId !== 'string' ||
      seen.has(line.menuItemId) ||
      !Number.isSafeInteger(line.quantity) ||
      line.quantity < 1 ||
      line.quantity > 1000 ||
      !Number.isSafeInteger(line.expectedUnitPrice) ||
      line.expectedUnitPrice < 0
    ) {
      fail(
        400,
        'INVALID_CART',
        'Invalid cart item or quantity.'
      );
    }

    seen.add(line.menuItemId);

    return {
      menuItemId: line.menuItemId,
      quantity: line.quantity,
      expectedUnitPrice: line.expectedUnitPrice,
    };
  }).sort((a, b) =>
    a.menuItemId.localeCompare(b.menuItemId)
  );

  return {
    items: lines,
    expectedTotal,
  };
}

// Validate actual prices and availability
function validateCart(cart) {
  const menu = readMenu();
  const unavailable = [];
  const lines = [];
  let priceChanged = false;

  for (const line of cart.items) {
    const food = menu.find(
      (item) => item.id === line.menuItemId
    );

    if (!food || !food.available) {
      unavailable.push(
        food?.name || line.menuItemId
      );
      continue;
    }

    if (
      !Number.isSafeInteger(food.price) ||
      food.price < 0
    ) {
      fail(
        500,
        'MENU_ERROR',
        'Menu price is invalid.'
      );
    }

    if (food.price !== line.expectedUnitPrice) {
      priceChanged = true;
    }

    lines.push({
      menuItemId: food.id,
      name: food.name,
      unitPrice: food.price,
      quantity: line.quantity,
      lineTotal: food.price * line.quantity,
    });
  }

  if (unavailable.length) {
    fail(
      409,
      'UNAVAILABLE',
      'Remove unavailable food and try again.',
      { unavailable }
    );
  }

  const subtotal = lines.reduce(
    (sum, line) => sum + line.lineTotal,
    0
  );

  const total = subtotal + DELIVERY_FEE;

  if (!Number.isSafeInteger(total)) {
    fail(
      400,
      'INVALID_CART',
      'Order total is too large.'
    );
  }

  return {
    lines,
    subtotal,
    deliveryFee: DELIVERY_FEE,
    total,
    priceChanged:
      priceChanged || total !== cart.expectedTotal,
  };
}

// Read confirmed order
function readOrder(id) {
  const row = db.prepare(`
    SELECT * FROM orders
    WHERE id = ?
  `).get(id);

  const lines = db.prepare(`
    SELECT
      menu_item_id AS menuItemId,
      name,
      unit_price AS unitPrice,
      quantity,
      unit_price * quantity AS lineTotal
    FROM order_lines
    WHERE order_id = ?
  `).all(id);

  return {
    id: row.id,
    status: row.status,
    createdAt: row.created_at,
    subtotal: row.subtotal,
    deliveryFee: row.delivery_fee,
    total: row.total,
    lines,
  };
}

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// Food menu
app.get('/menu', (_req, res) => {
  res.json(readMenu());
});

// Checkout validation
app.post('/checkout/validate', requireUser, (req, res) => {
  const cart = normalize(req.body);
  const quote = validateCart(cart);

  res.json(quote);
});

// Order creation
app.post('/orders', requireUser, (req, res) => {
  const { requestId } = req.body || {};

  if (
    typeof requestId !== 'string' ||
    !/^[0-9a-f-]{36}$/i.test(requestId)
  ) {
    fail(
      400,
      'INVALID_REQUEST',
      'Valid checkout request ID required.'
    );
  }

  const cart = normalize(req.body);
  const fingerprint = JSON.stringify(cart);

  db.exec('BEGIN IMMEDIATE');

  try {
    // Duplicate order prevention
    const existing = db.prepare(`
      SELECT id, fingerprint
      FROM orders
      WHERE customer_id = ?
      AND request_id = ?
    `).get(req.customerId, requestId);

    if (existing) {
      if (existing.fingerprint !== fingerprint) {
        fail(
          409,
          'REQUEST_CONFLICT',
          'Request ID already used for different data.'
        );
      }

      const order = readOrder(existing.id);

      db.exec('COMMIT');

      return res.json(order);
    }

    // Revalidate before ordering
    const quote = validateCart(cart);

    if (quote.priceChanged) {
      fail(
        409,
        'PRICE_CHANGED',
        'Please accept the latest price.',
        { quote }
      );
    }

    const id = randomUUID();

    db.prepare(`
      INSERT INTO orders
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      req.customerId,
      requestId,
      fingerprint,
      quote.subtotal,
      quote.deliveryFee,
      quote.total,
      'CONFIRMED',
      new Date().toISOString()
    );

    const insertLine = db.prepare(`
      INSERT INTO order_lines
      VALUES (?, ?, ?, ?, ?)
    `);

    for (const line of quote.lines) {
      insertLine.run(
        id,
        line.menuItemId,
        line.name,
        line.unitPrice,
        line.quantity
      );
    }

    const order = readOrder(id);

    db.exec('COMMIT');

    // Simulate lost response after order creation
    // Simulate a committed order followed by a lost response
    if (req.get('X-Demo-Lose-Response') === '1') {
      console.log('================================');
      console.log('LOST RESPONSE SIMULATION');
      console.log('Order successfully committed');
      console.log('Order ID:', order.id);
      console.log('Request ID:', requestId);
      console.log('Withholding response for 12 seconds');
      console.log('================================');

      const timer = setTimeout(() => {
        if (!res.destroyed) {
          res.destroy();
        }
      }, 12000);

      res.once('close', () => {
        clearTimeout(timer);
      });

      return;
    }

    return res.status(201).json(order);

  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
});

// Day 4: Order history and tracking routes
registerTrackingRoutes(app, requireUser);

// Unknown routes
app.use((_req, res) => {
  res.status(404).json({
    error: 'Route not found',
  });
});

// Global error handling
app.use((error, _req, res, _next) => {
  const status = error.status || 500;

  if (status >= 500) {
    console.error(error);
  }

  res.status(status).json({
    code: error.code || 'SERVER_ERROR',
    error: status >= 500
      ? 'Server error. Please retry.'
      : error.message,
    ...error.extra,
  });
});

// Start server
if (require.main === module) {
  const port = Number(process.env.PORT || 3000);

  app.listen(port, '0.0.0.0', () => {
    console.log(
      'FoodGo API: http://localhost:' + port
    );
  });
}

module.exports = app;
