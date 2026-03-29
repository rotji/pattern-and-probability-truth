// Adapter: In-memory Signal repository
import { Signal } from '../../core/entities/Signal';

export class InMemorySignalRepo {
  private signals: Signal[] = [];

  save(signal: Signal) {
    this.signals.push(signal);
  }

  getAll(): Signal[] {
    return this.signals;
  }
}
