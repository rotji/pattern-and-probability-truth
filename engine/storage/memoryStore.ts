// Storage: In-memory signal store
import { Signal } from '../core/signal';

export class MemoryStore {
  private signals: Signal[] = [];

  addSignal(signal: Signal) {
    this.signals.push(signal);
  }

  getSignals(): Signal[] {
    return this.signals;
  }
}
