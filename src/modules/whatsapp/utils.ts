import fs from "fs/promises";
import path from "path";

export const AUTH_BASE = path.resolve("auth");

export async function ensureDir(p: string) {
  await fs.mkdir(p, { recursive: true });
}

export async function rmDirSafe(p: string) {
  try {
    await fs.rm(p, { recursive: true, force: true });
  } catch {}
}

export function phoneToJid(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (!digits) throw new Error("Invalid phone");
  return `${digits}@s.whatsapp.net`;
}
