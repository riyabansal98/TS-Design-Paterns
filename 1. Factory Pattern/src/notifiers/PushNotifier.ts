import { Notifier } from "../types";
import type { PushClient } from "../clients/interfaces";

export class PushNotifier implements Notifier {
  constructor(private client: PushClient) {}
  async send(to: string, message: string): Promise<void> {
    await this.client.sendPush({ deviceToken: to, title: "Booking Confirmed", body: message });
    console.log("[PUSH] sent to device", to);
  }
}