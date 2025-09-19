import { buildApp } from "./app.js";
import { env } from "./utils/env.js";

global.instances = {};

const app = buildApp();
app
  .listen({ port: env.PORT, host: "0.0.0.0" })
  .then(() => app.log.info(`http://localhost:${env.PORT} | /docs`))
  .catch((e) => {
    app.log.error(e);
    process.exit(1);
  });
