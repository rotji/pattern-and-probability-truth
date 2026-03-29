// Policy: Signal validation
import { Signal } from '../entities/Signal';

export class SignalPolicy {
  static isValid(signal: Signal): boolean {
    return typeof signal.value === 'number' && typeof signal.weight === 'number';
  }
}
