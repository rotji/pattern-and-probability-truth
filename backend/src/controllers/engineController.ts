import { Request, Response } from 'express';
import { runEngine } from '../engine';
import { Signal } from '../../../core/entities/Signal';
import { SignalPolicy } from '../../../core/policies/SignalPolicy';

export const engineRun = (req: Request, res: Response) => {
  const signalsRaw = req.body.signals;
  if (!Array.isArray(signalsRaw)) {
    return res.status(400).json({ error: 'signals must be an array' });
  }
  const signals: Signal[] = [];
  for (const s of signalsRaw) {
    if (
      typeof s !== 'object' ||
      typeof s.id !== 'string' ||
      typeof s.value !== 'number' ||
      typeof s.weight !== 'number'
    ) {
      return res.status(400).json({ error: 'Each signal must have id (string), value (number), and weight (number)' });
    }
    const signal = new Signal(s.id, s.value, s.weight);
    if (!SignalPolicy.isValid(signal)) {
      return res.status(400).json({ error: `Invalid signal: ${JSON.stringify(s)}` });
    }
    signals.push(signal);
  }
  try {
    const result = runEngine(signals);
    res.json({
      probability: result.probability,
      aggregate: result.aggregate
    });
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    res.status(500).json({ error: 'Engine error', details: message });
  }
};
