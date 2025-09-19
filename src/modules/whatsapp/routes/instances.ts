import { FastifyPluginAsync } from "fastify";
import { InstancesPostSchema, InstancesDeleteSchema } from "../schema";
import { WhatsappInstances } from "../instanceManager";
import { v4 as uuid } from "uuid";

const instancesRoute: FastifyPluginAsync = async (app) => {
  app.post(
    "/instances",
    { schema: InstancesPostSchema },
    async (req, reply) => {
      let { key, phoneNumber } = (req.body ?? {}) as {
        key?: string;
        phoneNumber: string;
      };
      try {
        key = !key ? uuid() : key;
        const wainstance = new WhatsappInstances({
          key,
          phoneNumber,
        });
        await wainstance.init();
        global.instances[key] = wainstance;
        return reply
          .code(201)
          .send({ message: "instance created", key, success: true });
      } catch (error) {
        return reply.code(400).send({
          message: "internal server error",
          error: (error as Error).message,
        });
      }
    }
  );
};

export default instancesRoute;
