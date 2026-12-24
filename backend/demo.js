
const db = require('./database');

function seedCancelled() {
  const id =
    '00000000-0000-4000-8000-000000000005';

  const createdAt = new Date(
    Date.now() - 90000
  ).toISOString();

  const cancelledAt = new Date(
    Date.now() - 60000
  ).toISOString();

  db.exec('BEGIN IMMEDIATE');

  try {
    db.prepare(`
      INSERT OR IGNORE INTO orders
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      'demo-user',
      'cancelled-fixture',
      'fixture',
      200,
      50,
      250,
      'CANCELLED',
      createdAt
    );

    db.prepare(`
      INSERT OR IGNORE INTO order_lines
      VALUES (?, ?, ?, ?, ?)
    `).run(
      id,
      '1',
      'Chicken Burger',
      200,
      1
    );

    db.prepare(`
      INSERT OR IGNORE INTO status_events
      VALUES (?, ?, ?)
    `).run(
      id,
      'CANCELLED',
      cancelledAt
    );

    db.exec('COMMIT');

    return id;

  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

if (require.main === module) {
  const command = process.argv[2];

  if (command === 'seed') {
    console.log(
      'Cancelled demo order: ' + seedCancelled()
    );

  } else if (command === 'reset') {
    db.exec(`
      BEGIN IMMEDIATE;
      DELETE FROM status_events;
      DELETE FROM order_lines;
      DELETE FROM orders;
      COMMIT;
    `);

    console.log('All local demo orders removed.');

  } else {
    console.log(
      'Use: node demo.js seed OR node demo.js reset'
    );
  }
}

module.exports = {
  seedCancelled,
};
