
//This class never knows if its email, SMS, push. 
//That's where decouplig wins.
import { Channel } from "../types";
import { NotifierFactory } from "../factory/NotifierFactory";

export class BookingConfirmationService {
  constructor(private notifierFactory: NotifierFactory) {}

  async sendConfirmation(params: {
    userId: string;
    contact: string;     // email, phone, or device token based on channel
    channel: Channel;
    bookingId: string;
  }): Promise<void> {
    const { contact, channel, bookingId } = params;
    const notifier = this.notifierFactory.get(channel);
    const message = `Your booking ${bookingId} is confirmed.`;
    await notifier.send(contact, message);
  }
}