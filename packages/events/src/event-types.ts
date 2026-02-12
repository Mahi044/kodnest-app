// Shared event type definitions for KodNestCareers.
// Extend with concrete domain events later.

export interface DomainEvent {
  type: string;
  occurredAt: Date;
  payload: unknown;
}

export type EventType = string;
