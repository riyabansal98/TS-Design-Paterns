export interface EmailClient {
    sendEmail(input: { to: string; subject: string; body: string }): Promise<void>;
}
  
export interface SmsClient {
    sendSms(input: { to: string; message: string }): Promise<void>;
}
  
export interface PushClient {
    sendPush(input: { deviceToken: string; title: string; body: string }): Promise<void>;
}

export interface WhatsappClient {
    sendWhatsapp(intput: {to: string; message: string}): Promise<void>:
}