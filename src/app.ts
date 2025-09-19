import Fastify from "fastify";
import security from "./plugins/security";
import swagger from "./plugins/swagger";
import whatsappModule from "./modules/whatsapp";

export function buildApp() {
  const app = Fastify({
    logger: true,
    ajv: {
      customOptions: {
        strict: false,
        allowUnionTypes: true,
      },
      plugins: [
        (ajv: any) => {
          ajv.addKeyword("example"); // cukup “known”, tidak divalidasi
        },
      ],
    },
  });

  app.register(security);
  app.register(swagger, {
    openapi: {
      info: { title: "WhatsApp API", version: "1.0.0" },
    },
  });
  app.get("/", async () => ({ name: "WhatsApp API", ok: true }));
  app.register(whatsappModule, { prefix: "/wa" }); // semua endpoint di bawah /wa

  return app;
}
