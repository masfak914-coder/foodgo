
const db = require('./database');

const STEPS = [
  { status: 'CONFIRMED', after: 0 },
  { status: 'PREPARING', after: 15000 },
  { status: 'OUT_FOR_DELIVERY', after: 30000 },
  { status: 'DELIVERED', after: 45000 },
];

function advanceOrder(row, now) {
  if (
    row.status === 'DELIVERED' ||
    row.status === 'CANCELLED'
  ) return;

  const created = Date.parse(row.created_at);

  const current = STEPS.findIndex(
    (step) => step.status === row.status
  );

  if (!Number.isFinite(created) || current < 0) {
    return;
  }

  for (const step of STEPS.slice(current + 1)) {
    if (now - created < step.after) break;

    db.prepare(`
      INSERT OR IGNORE INTO status_events
      VALUES (?, ?, ?)
    `).run(
      row.id,
      step.status,
      new Date(created + step.after).toISOString()
    );

    db.prepare(`
      UPDATE orders
      SET status = ?
      WHERE id = ?
    `).run(step.status, row.id);
  }
}

function readTrackedOrder(id) {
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

  const statusEvents = db.prepare(`
    SELECT
      status,
      occurred_at AS occurredAt
    FROM status_events
    WHERE order_id = ?
    ORDER BY occurred_at, rowid
  `).all(id);

  return {
    id: row.id,
    status: row.status,
    createdAt: row.created_at,
    subtotal: row.subtotal,
    deliveryFee: row.delivery_fee,
    total: row.total,
    lines,
    statusEvents,
  };
}

function registerTrackingRoutes(app, requireUser) {

  // Customer order history
  app.get('/me/orders', requireUser, (req, res) => {
    const rows = db.prepare(`
      SELECT * FROM orders
      WHERE customer_id = ?
      ORDER BY created_at DESC, id DESC
    `).all(req.customerId);

    db.exec('BEGIN IMMEDIATE');

    try {
      for (const row of rows) {
        advanceOrder(row, Date.now());
      }

      const orders = rows.map((row) =>
        readTrackedOrder(row.id)
      );

      db.exec('COMMIT');

      res.json(orders);

    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }
  });

  // Individual order tracking
  app.get('/orders/:id', requireUser, (req, res) => {
    const row = db.prepare(`
      SELECT * FROM orders
      WHERE id = ?
      AND customer_id = ?
    `).get(
      req.params.id,
      req.customerId
    );

    if (!row) {
      return res.status(404).json({
        code: 'ORDER_NOT_FOUND',
        error: 'Order not found.',
      });
    }

    db.exec('BEGIN IMMEDIATE');

    try {
      advanceOrder(row, Date.now());

      const order = readTrackedOrder(row.id);

      db.exec('COMMIT');

      res.json(order);

    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }
  });
}

module.exports = {
  registerTrackingRoutes,
};
