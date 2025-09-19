import type makeWASocket from "baileys";
import { WAMessage } from "baileys";

export type WhatsappOptions = {
  key?: string;
  webhookUrl?: string;
  phoneNumber: string;
};

export type InstanceState = {
  key: string;
  chats: Map<string, unknown>;
  qr?: string;
  messages: WAMessage[];
  qrRetry: number;
  customWebhook?: string;
  pairingCode?: string;
};
