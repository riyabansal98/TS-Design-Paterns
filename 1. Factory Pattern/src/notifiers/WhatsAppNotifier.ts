import { Notifier } from "../types";
import type { WhatsappClient } from "../clients/interfaces";

export class WhatsAppNotifier implements Notifier {

  constructor(private client: WhatsappClient) {}
  async send(to: string, message: string): Promise<void> {
    await this.client.sendWhatsapp({ to, message });
  }
}