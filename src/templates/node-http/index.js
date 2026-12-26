import { createApp } from "./server.js";

const app = createApp();
app.listen(Number(process.env.PORT ?? 3000), "127.0.0.1", () => {
  console.log(`Listening on http://127.0.0.1:${app.address().port}/health`);
});
