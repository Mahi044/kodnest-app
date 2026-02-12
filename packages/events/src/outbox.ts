// Outbox pattern scaffold for reliable event publishing.
// Implement persistence and dispatching later.

import type { DomainEvent } from "./event-types";

export interface OutboxStore {
  save(event: DomainEvent): Promise<void>;
}

export async function enqueueEvent(_store: OutboxStore, _event: DomainEvent): Promise<void> {
  // Replace with real persistence later.
}
