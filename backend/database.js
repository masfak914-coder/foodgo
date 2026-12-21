
const { DatabaseSync } = require('node:sqlite');
const path = require('node:path');

const db = new DatabaseSync(
  process.env.FOODGO_DB ||
  path.join(__dirname, 'foodgo.db')
);

db.exec(`
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    customer_id TEXT NOT NULL,
    request_id TEXT NOT NULL,
    fingerprint TEXT NOT NULL,
    subtotal INTEGER NOT NULL,
    delivery_fee INTEGER NOT NULL,
    total INTEGER NOT NULL,
    status TEXT NOT NULL,
    created_at TEXT NOT NULL,
    UNIQUE(customer_id, request_id)
  );

  CREATE TABLE IF NOT EXISTS order_lines (
    order_id TEXT NOT NULL REFERENCES orders(id),
    menu_item_id TEXT NOT NULL,
    name TEXT NOT NULL,
    unit_price INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    PRIMARY KEY (order_id, menu_item_id)
  );

  CREATE TABLE IF NOT EXISTS status_events (
    order_id TEXT NOT NULL REFERENCES orders(id),
    status TEXT NOT NULL,
    occurred_at TEXT NOT NULL,
    PRIMARY KEY (order_id, status)
  );

  INSERT OR IGNORE INTO status_events
  SELECT id, 'CONFIRMED', created_at FROM orders;

  CREATE TRIGGER IF NOT EXISTS order_confirmed_event
  AFTER INSERT ON orders
  BEGIN
    INSERT OR IGNORE INTO status_events
    VALUES (NEW.id, 'CONFIRMED', NEW.created_at);
  END;
`);

module.exports = db;
