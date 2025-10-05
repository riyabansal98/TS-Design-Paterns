import { EmailClient, SmsClient, PushClient, WhatsappClient } from "./interfaces";

export class ConsoleEmailClient implements EmailClient {
  async sendEmail({ to, subject, body }: { to: string; subject: string; body: string }) {
    await Promise.resolve();
    console.log(`(EmailClient) to=${to} subject="${subject}" body="${body}"`);
  }
}

export class ConsoleSmsClient implements SmsClient {
  async sendSms({ to, message }: { to: string; message: string }) {
    await Promise.resolve();
    console.log(`(SmsClient) to=${to} message="${message}"`);
  }
}

export class ConsolePushClient implements PushClient {
  async sendPush({ deviceToken, title, body }: { deviceToken: string; title: string; body: string }) {
    await Promise.resolve();
    console.log(`(PushClient) token=${deviceToken} title="${title}" body="${body}"`);
  }
}

export class ConsoleWhatsappClient implements WhatsappClient {
    async sendWhatsapp( {to, message}: {to: string; message: string}) {
        await Promise.resolve();
        //console
    }
}

