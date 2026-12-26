import { createServer } from "node:http";

export function createApp() {
  return createServer((request, response) => {
    const healthy = request.method === "GET" && request.url === "/health";
    response.writeHead(healthy ? 200 : 404, {
      "Content-Type": "application/json",
    });
    response.end(JSON.stringify(healthy ? { ok: true } : { error: "Not found" }));
  });
}
