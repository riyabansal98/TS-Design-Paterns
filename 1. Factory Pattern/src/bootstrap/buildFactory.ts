//Creates clients, creates the factory

import { NotifierFactory } from "../factory/NotifierFactory";
import { ConsoleEmailClient, ConsoleSmsClient, ConsolePushClient, ConsoleWhatsappClient } from "../clients/consoleClients";
import { EmailNotifier } from "../notifiers/EmailNotifier";
import { SmsNotifier } from "../notifiers/SmsNotifier";
import { PushNotifier } from "../notifiers/PushNotifier";
import { WhatsAppNotifier } from "../notifiers/WhatsAppNotifier";

export function buildNotifierFactory(): NotifierFactory {
  const factory = new NotifierFactory();

  const emailClient = new ConsoleEmailClient();
  const smsClient = new ConsoleSmsClient();
  const pushClient = new ConsolePushClient();
  const waClient = new ConsoleWhatsappClient();

  factory.register("email", () => new EmailNotifier(emailClient));
  factory.register("sms",   () => new SmsNotifier(smsClient));
  factory.register("push",  () => new PushNotifier(pushClient));
  factory.register("whatsapp", () => new WhatsAppNotifier(waClient));

  return factory;
}