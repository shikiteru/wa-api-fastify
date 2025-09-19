import "dotenv/config";
import { z } from "zod";

const EnvSchema = z.object({
  PORT: z.coerce.number().int().positive(),
});

export const env = EnvSchema.parse(process.env);
