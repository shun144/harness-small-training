import { serve } from "@hono/node-server";
import { createApp } from "@/app";

const port = 3000;
const app = createApp();

serve({ fetch: app.fetch, port }, (info) => {
  console.log(`listening on http://localhost:${info.port}`);
});
