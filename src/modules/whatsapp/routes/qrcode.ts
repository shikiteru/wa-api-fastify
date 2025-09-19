import { FastifyPluginAsync } from "fastify";
import { QrGetSchema } from "../schema";

const qrcodeRoute: FastifyPluginAsync = async (app) => {
  app.get("/qrcode", { schema: QrGetSchema }, async (req, reply) => {
    const { key, type } = req.query as {
      key: string;
      type?: "base64" | "pairingCode";
    };

    if (!global.instances[key]) {
      return reply.code(400).send({
        error: "INSTANCE_NOT_FOUND",
        message: "Instance not found",
      });
    }

    if (type === "base64") {
      const dataUrl = await global.instances[key].getQr();
      if (!dataUrl) {
        return reply.code(400).send({
          error: "QR_NOT_AVAILABLE",
          message: "QR not available or already logged in",
        });
      }
      return reply
        .code(200)
        .send({ success: true, qr: dataUrl, message: "QR generated" });
    }

    if (type === "pairingCode") {
      const pairingCode = await global.instances[key].getPairingCode();
      if (!pairingCode) {
        return reply.code(400).send({
          error: "PAIRING_CODE_NOT_AVAILABLE",
          message: "Pairing code not available",
        });
      }
      return reply.code(200).send({
        success: true,
        pairingCode,
        message: "Pairing code generated",
      });
    }

    const dataUrl = await global.instances[key].getQr();
    if (!dataUrl) {
      return reply.code(400).send({
        error: "QR_NOT_AVAILABLE",
        message: "QR not available or already logged in",
      });
    }

    reply.header("Content-Type", "text/html; charset=utf-8");
    return reply.send(`
      <!doctype html>
      <html>
      <head><meta charset="utf-8"><title>QR ${key}</title></head>
      <body style="display:flex;align-items:center;justify-content:center;height:100vh;background:#111">
        <img alt="qr" src="${dataUrl}" style="width:320px;height:320px;border-radius:12px;box-shadow:0 10px 40px rgba(0,0,0,.6);background:#fff"/>
      </body>
      </html>
    `);
  });
};

export default qrcodeRoute;
