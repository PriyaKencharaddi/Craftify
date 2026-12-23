// Use the API served by the active Craftify app by default. A deployed
// environment can still supply a separate backend through VITE_API_BASE_URL.
const configuredApiBase = (import.meta as ImportMeta & { env?: Record<string, string | undefined> })
  .env?.VITE_API_BASE_URL?.trim().replace(/\/$/, '');
export const API_BASE_URL = configuredApiBase || '/api';
