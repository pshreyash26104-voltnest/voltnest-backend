const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const app = require("../src/app");

let server;
let baseUrl;

before(async () => {
  server = app.listen(0, "127.0.0.1");
  await new Promise((resolve, reject) => {
    server.once("listening", resolve);
    server.once("error", reject);
  });
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  if (server) await new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  });
});

test("health endpoint responds and device API validates and stores simulated devices", async () => {
  const healthResponse = await fetch(`${baseUrl}/api/v1/health`);
  assert.equal(healthResponse.status, 200);
  const health = await healthResponse.json();
  assert.equal(health.success, true);

  const invalidResponse = await fetch(`${baseUrl}/api/v1/devices`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ name: "Desk lamp", type: "unknown" })
  });
  assert.equal(invalidResponse.status, 400);
  const invalid = await invalidResponse.json();
  assert.equal(invalid.error.code, "VALIDATION_ERROR");

  const createResponse = await fetch(`${baseUrl}/api/v1/devices`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ name: "Test desk lamp", type: "light", room: "Study" })
  });
  assert.equal(createResponse.status, 201);
  const created = await createResponse.json();
  assert.equal(created.data.name, "Test desk lamp");
  assert.equal(created.data.status, "offline");
  assert.ok(created.data.id);

  const detailResponse = await fetch(`${baseUrl}/api/v1/devices/${created.data.id}`);
  assert.equal(detailResponse.status, 200);
  const detail = await detailResponse.json();
  assert.equal(detail.data.id, created.data.id);

  const listResponse = await fetch(`${baseUrl}/api/v1/devices`);
  assert.equal(listResponse.status, 200);
  const list = await listResponse.json();
  assert.ok(list.data.some((device) => device.id === created.data.id));

  const missingResponse = await fetch(`${baseUrl}/api/v1/devices/not-a-real-device`);
  assert.equal(missingResponse.status, 404);
  const missing = await missingResponse.json();
  assert.equal(missing.error.code, "DEVICE_NOT_FOUND");
});
