// Interface: Input port
import { Signal } from '../core/signal';

export interface InputPort {
  getSignals(): Promise<Signal[]>;
}
