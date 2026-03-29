// Interface: Output port

export interface OutputPort {
  outputProbability(probability: number): Promise<void>;
}
