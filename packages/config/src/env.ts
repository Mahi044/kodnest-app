// Environment configuration scaffold.
// Read from process.env and validate later.

export interface AppEnv {
  appEnv: string;
  appPort: number;
}

export function loadEnv(): AppEnv {
  const appEnv = process.env.APP_ENV ?? "local";
  const appPort = Number(process.env.APP_PORT ?? "3000");

  return { appEnv, appPort };
}
