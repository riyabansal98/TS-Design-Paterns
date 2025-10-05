import { Notifier } from "../types";
import type { EmailClient } from "../clients/interfaces";

export class EmailNotifier implements Notifier {
  constructor(private client: EmailClient) {}
  async send(to: string, message: string): Promise<void> {
    await this.client.sendEmail({ to, subject: "Booking Confirmation", body: message });
    console.log("[EMAIL] sent to", to);
  }
}