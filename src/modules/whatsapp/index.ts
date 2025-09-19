import { FastifyPluginAsync } from "fastify";
import instancesRoute from "./routes/instances";
import qrcodeRoute from "./routes/qrcode";
import messageRoute from "./routes/message";

const whatsappModule: FastifyPluginAsync = async (app) => {
  await app.register(instancesRoute);
  await app.register(qrcodeRoute);
  await app.register(messageRoute);
};

export default whatsappModule;
