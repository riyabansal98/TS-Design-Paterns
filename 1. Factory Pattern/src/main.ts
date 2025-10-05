import { buildNotifierFactory } from "./bootstrap/buildFactory";
import { BookingConfirmationService } from "./services/BookingConfirmationService";

async function demo() {
  const factory = buildNotifierFactory();
  const svc = new BookingConfirmationService(factory);

  await svc.sendConfirmation({
    userId: "userA",
    contact: "alice@example.com",
    channel: "email",
    bookingId: "BKG-123",
  });

  await svc.sendConfirmation({
    userId: "userB",
    contact: "+44-7700-900123",
    channel: "sms",
    bookingId: "BKG-456",
  });

  await svc.sendConfirmation({
    userId: "userC",
    contact: "deviceToken-xyz",
    channel: "push",
    bookingId: "BKG-789",
  });
}

demo().catch(console.error);