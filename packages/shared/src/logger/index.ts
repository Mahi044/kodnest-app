// Shared logger interface.
// Plug in Winston, Pino, or another logger later.

export interface Logger {
  info(message: string, meta?: Record<string, unknown>): void;
  warn(message: string, meta?: Record<string, unknown>): void;
  error(message: string, meta?: Record<string, unknown>): void;
}

export const noopLogger: Logger = {
  info() {},
  warn() {},
  error() {}
};
