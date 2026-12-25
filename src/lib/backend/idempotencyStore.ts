// Bounded FIFO in-memory idempotency store for deduplicating payment webhook events.

const MAX_IDEMPOTENCY_ENTRIES = 10_000;

export interface EventIdempotencyStore {
  has(eventId: string): Promise<boolean>;
  record(eventId: string): Promise<void>;
}

export class InMemoryEventIdempotencyStore implements EventIdempotencyStore {
  private readonly seen = new Set<string>();
  private readonly maxEntries: number;

  constructor(maxEntries: number = MAX_IDEMPOTENCY_ENTRIES) {
    this.maxEntries = maxEntries;
  }

  async has(eventId: string): Promise<boolean> {
    return this.seen.has(eventId);
  }

  async record(eventId: string): Promise<void> {
    if (this.seen.has(eventId)) return;
    while (this.seen.size >= this.maxEntries) {
      const oldest = this.seen.values().next().value;
      if (oldest === undefined) break;
      this.seen.delete(oldest);
    }
    this.seen.add(eventId);
  }

  reset(): void {
    this.seen.clear();
  }
}

const defaultStore = new InMemoryEventIdempotencyStore();

export function getDefaultIdempotencyStore(): EventIdempotencyStore {
  return defaultStore;
}

export function resetIdempotencyStore(): void {
  defaultStore.reset();
}
