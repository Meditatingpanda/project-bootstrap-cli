import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { test } from "node:test";

function run(...args) {
  return execFileSync(process.execPath, ["index.js", ...args], {
    cwd: new URL(".", import.meta.url),
    encoding: "utf8",
  });
}

test("greets the world without arguments", () => {
  assert.equal(run(), "Hello, world!\n");
});

test("accepts multi-word names", () => {
  assert.equal(run("Ada", "Lovelace"), "Hello, Ada Lovelace!\n");
});
