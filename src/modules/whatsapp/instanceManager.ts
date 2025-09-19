import makeWASocket, {
  useMultiFileAuthState,
  DisconnectReason,
  Browsers,
  AuthenticationState,
  fetchLatestBaileysVersion,
  WASocket,
  ConnectionState,
} from "baileys";
import path from "path";
import { AUTH_BASE, rmDirSafe } from "./utils";
import type { InstanceState, WhatsappOptions } from "./types";
import { logger } from "../../utils/logger";
import { Logger } from "pino";

export class WhatsappInstances {
  private readonly key: string;
  private readonly phoneNumber: string;
  private readonly sessionPath: string;
  private readonly logger: Logger;
  private state: InstanceState;
  private pairingCode?: string;
  private saveCreds?: () => Promise<void>;
  private sock?: WASocket;
  private reconnecting = false;

  constructor(opts: WhatsappOptions) {
    this.key = opts.key as string;
    this.phoneNumber = opts.phoneNumber;
    this.sessionPath = path.join(AUTH_BASE, this.key);
    this.logger = logger;
    this.state = {
      key: this.key,
      chats: new Map(),
      qr: "",
      messages: [],
      qrRetry: 0,
      pairingCode: "",
    };
  }
  Delay(delayMs = 1000) {
    return new Promise((resolve) => setTimeout(resolve, delayMs));
  }
  async init() {
    const { state, saveCreds } = await useMultiFileAuthState(this.sessionPath);
    this.saveCreds = saveCreds;
    await this.connect(state);
    return this;
  }

  private async connect(authState: AuthenticationState) {
    const { version } = await fetchLatestBaileysVersion();
    this.sock = makeWASocket({
      auth: authState,
      logger: this.logger,
      defaultQueryTimeoutMs: 10000,
      browser: Browsers.ubuntu("Firefox"),
      version: version,
    });
    if (this.sock && !authState.creds.registered) {
      await this.Delay(1500);
      this.pairingCode = await this.sock?.requestPairingCode(this.phoneNumber);
      this.logger.info({ key: this.key }, "Pairing Code: ", this.pairingCode);
      this.state.pairingCode = this.pairingCode;
    }
    this.bindSocketEvents(this.sock);
    this.logger.info({ key: this.key }, "WA connected()");
  }

  private bindSocketEvents(sock: WASocket) {
    if (this.saveCreds) {
      sock.ev.on("creds.update", this.saveCreds);
    }
    sock.ev.on("connection.update", (update) =>
      this.onConnectionUpdate(update)
    );
    sock.ev.on("messages.upsert", (m) => console.log(m));
  }

  private async onConnectionUpdate(
    update: Partial<ConnectionState> & {
      qr?: string;
      lastDisconnect?: { error?: any };
    }
  ) {
    const { connection, lastDisconnect, qr } = update;

    if (qr) {
      this.state.qr = qr;
      this.state.qrRetry += 1;
      this.logger.info(
        { key: this.key, tries: this.state.qrRetry },
        "QR received"
      );
    }
    if (connection === "open") {
      this.logger.info({ key: this.key }, "WA connection open");
      this.state.qr = "";
      this.state.qrRetry = 0;
    }
    if (connection === "close") {
      const code = (lastDisconnect as any)?.error?.output?.statusCode;
      const reason =
        DisconnectReason[code as keyof typeof DisconnectReason] ?? code;
      this.logger.warn({ key: this.key, code, reason }, "WA connection closed");

      const shouldReconnect = code !== DisconnectReason.loggedOut;
      if (shouldReconnect) {
        this.scheduleReconnect();
      } else {
        rmDirSafe(this.sessionPath);
        delete global.instances[this.key];
      }
    }
  }

  private scheduleReconnect(delayMs = 3000) {
    if (this.reconnecting) return;
    this.reconnecting = true;
    this.logger.info({ key: this.key }, `Reconnect in ${delayMs}ms`);
    setTimeout(async () => {
      try {
        const { state } = await useMultiFileAuthState(this.sessionPath);
        await this.connect(state);
      } catch (err) {
        this.logger.error({ err }, "reconnect failed");
      } finally {
        this.reconnecting = false;
      }
    }, delayMs);
  }
  getWhatsAppId(id: string) {
    if (id.includes("@g.us") || id.includes("@s.whatsapp.net")) return id;
    return id.includes("-") ? `${id}@g.us` : `${id}@s.whatsapp.net`;
  }
  async getQr(): Promise<string> {
    return this.state.qr ?? "";
  }

  async getPairingCode() {
    return this.state.pairingCode;
  }

  async sendMessage(to: string, message: string) {
    if (!this.sock) {
      throw new Error("Socket not connected");
    }
    await this.sock.sendMessage(this.getWhatsAppId(to), { text: message });
  }
}
