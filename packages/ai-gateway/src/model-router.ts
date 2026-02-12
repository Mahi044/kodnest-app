// Model routing scaffold for AI providers.
// Implement provider selection and routing rules later.

export interface ModelRoute {
  provider: string;
  model: string;
}

export function selectRoute(_intent: string): ModelRoute | null {
  // Replace with real routing logic later.
  return null;
}
