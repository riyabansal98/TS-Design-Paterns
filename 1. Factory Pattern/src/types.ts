export interface Notifier {
    send(to: string, message: string): Promise<void>;
}
  
export type Channel = "email" | "sms" | "push" | "whatsapp";