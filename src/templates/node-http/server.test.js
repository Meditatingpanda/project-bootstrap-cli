import assert from "node:assert/strict";
import { once } from "node:events";
import { test } from "node:test";
import { createApp } from "./server.js";

test("serves health checks and rejects unknown routes", async (t) => {
  const app = createApp();
  app.listen(0, "127.0.0.1");
  t.after(() => app.close());
  await once(app, "listening");
  const base = `http://127.0.0.1:${app.address().port}`;

  const health = await fetch(base + "/health");
  assert.equal(health.status, 200);
  assert.deepEqual(await health.json(), { ok: true });

  const missing = await fetch(base + "/missing");
  assert.equal(missing.status, 404);
  assert.deepEqual(await missing.json(), { error: "Not found" });
});
