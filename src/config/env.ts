/**
 * Typed access to Vite environment variables.
 *
 * All keys must be prefixed with VITE_ to be exposed to the browser bundle.
 * Validated at module load time so misconfiguration surfaces immediately.
 */

function requireEnv(key: string): string {
  const value = import.meta.env[key] as string | undefined;
  if (!value) {
    throw new Error(
      `[Config] Missing required environment variable: "${key}". ` +
      `Copy .env.example → .env and fill in the values.`
    );
  }
  return value;
}

export const env = {
  /** Full base URL for the Spring Boot API, e.g. http://localhost:8080/api */
  API_BASE_URL: requireEnv('VITE_API_BASE_URL'),

  /** localStorage / sessionStorage key used to persist the JWT */
  TOKEN_STORAGE_KEY: requireEnv('VITE_TOKEN_STORAGE_KEY'),

  /** Human-readable application name */
  APP_NAME: (import.meta.env['VITE_APP_NAME'] as string | undefined) ?? 'SecureApp',

  /** Whether we are running in production mode */
  IS_PRODUCTION: import.meta.env.PROD as boolean,
} as const;
