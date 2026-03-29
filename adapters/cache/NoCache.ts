// Adapter: No cache (placeholder)
export class NoCache {
  get(key: string): undefined {
    return undefined;
  }
  set(key: string, value: any): void {}
}
