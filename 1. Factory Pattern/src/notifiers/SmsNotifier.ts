import { Notifier } from "../types";
import type { SmsClient } from "../clients/interfaces";

export class SmsNotifier implements Notifier {
  constructor(private client: SmsClient) {}
  async send(to: string, message: string): Promise<void> {
    await this.client.sendSms({ to, message });
    console.log("[SMS] sent to", to);
  }
}