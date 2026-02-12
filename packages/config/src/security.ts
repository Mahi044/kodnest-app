// Security-related configuration scaffold.
// Centralize secrets and security toggles here later.

export interface SecurityConfig {
  csrfEnabled: boolean;
}

export function loadSecurityConfig(): SecurityConfig {
  return {
    csrfEnabled: true
  };
}
