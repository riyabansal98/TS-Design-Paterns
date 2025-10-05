//heart of the pattern
// Keeps a registry (a map) from a key like "sms" > a maker function that returns the
//right notifier
//Why  a registry?  Adding a new channel = 1 line to register that channel


import { Notifier } from "../types";

type Maker = () => Notifier;

export class NotifierFactory {
  private registry = new Map<string, Maker>();

  register(key: string, maker: Maker) {
    this.registry.set(key, maker);
  }

  get(key: string): Notifier {
    const maker = this.registry.get(key);
    if (!maker) throw new Error(`Unsupported channel: ${key}`);
    return maker();
  }
}