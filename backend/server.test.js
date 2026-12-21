const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('./server');

test('FoodGo HTTP API', async (t) => {
  const server = await new Promise((resolve) => {
    const running = app.listen(0, '127.0.0.1', () => resolve(running));
  });
  const base = 'http://127.0.0.1:' + server.address().port;
  t.after(() => new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  }));

  await t.test('health endpoint', async () => {
    const res = await fetch(base + '/health');
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { status: 'ok' });
  });

  await t.test('menu contains four unique items and valid fields', async () => {
    const res = await fetch(base + '/menu');
    assert.equal(res.status, 200);
    const items = await res.json();
    assert.equal(items.length, 4);
    assert.equal(new Set(items.map(item => item.id)).size, 4);
    for (const item of items) {
      assert.equal(typeof item.name, 'string');
      assert.equal(typeof item.description, 'string');
      assert.equal(typeof item.category, 'string');
      assert.equal(typeof item.image, 'string');
      assert.ok(Number.isInteger(item.price) && item.price > 0);
      assert.equal(typeof item.available, 'boolean');
    }
    assert.ok(items.some(item => !item.available));
  });

  await t.test('unknown endpoint returns 404', async () => {
    const res = await fetch(base + '/unknown');
    assert.equal(res.status, 404);
    assert.equal((await res.json()).error, 'Route not found');
  });
});
