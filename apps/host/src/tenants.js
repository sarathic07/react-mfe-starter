import { loadRemote, registerRemotes } from '@module-federation/runtime';

// Per-tenant composition: each client gets only its modules.
// A real deployment picks the tenant from the subdomain and reads remote URLs from env config;
// locally we use ?tenant= and localhost ports; builds read VITE_DASHBOARD_URL and VITE_PROFILE_URL.
export const tenants = {
  acme: { label: 'Acme Health', modules: ['dashboard', 'profile'] },
  globex: { label: 'Globex Benefits', modules: ['profile'] },
};

export const remotes = {
  dashboard: { label: 'Dashboard', entry: `${import.meta.env.VITE_DASHBOARD_URL ?? 'http://localhost:5001'}/remoteEntry.js` },
  profile: { label: 'My profile', entry: `${import.meta.env.VITE_PROFILE_URL ?? 'http://localhost:5002'}/remoteEntry.js` },
};

export function currentTenant() {
  const id = new URLSearchParams(window.location.search).get('tenant');
  return tenants[id] ? id : 'acme';
}

// Register only this tenant's remotes. A tenant without the dashboard
// never downloads any of its files.
export function registerTenantRemotes(tenantId) {
  registerRemotes(
    tenants[tenantId].modules.map((id) => ({ name: id, entry: remotes[id].entry, type: 'module' })),
  );
}

export function loadRemoteApp(id) {
  return loadRemote(`${id}/App`);
}
