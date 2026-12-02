const test = require("node:test");
const assert = require("node:assert/strict");
const app = require("../src/app");

test("GET /api/v1/health returns healthy status", async () => {
  const server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));

  try {
    const address = server.address();
    const response = await fetch(`http://127.0.0.1:${address.port}/api/v1/health`);
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(body.success, true);
    assert.equal(body.service, "VoltNest API");
    assert.equal(body.status, "healthy");
    assert.ok(body.timestamp);
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => error ? reject(error) : resolve());
    });
  }
});
