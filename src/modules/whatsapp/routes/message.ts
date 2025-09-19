import { FastifyPluginAsync } from "fastify";
import { MessagePostSchema } from "../schema";

const messageRoute: FastifyPluginAsync = async (app) => {
  app.post(
    "/sendmessage",
    { schema: MessagePostSchema },
    async (req, reply) => {
      const { phone, message } = req.body as { phone: string; message: string };
      const { key } = req.query as { key: string };
      try {
        const instance = global.instances[key];
        if (!instance) {
          return reply.status(400).send({ error: "Instance not found" });
        }
        await instance.sendMessage(phone, message);
        return reply.send({
          success: true,
          message: "Message success sent",
          data: { phone, message },
        });
      } catch (error) {
        return reply.status(400).send({
          success: false,
          error: "ERROR_FOUND",
          message: (error as Error).message,
        });
      }
    }
  );
};

export default messageRoute;
