# React micro-frontend starter

One host, two remote apps and a shared UI library, wired together with Module Federation on Vite. It shows the patterns a real monolith-to-micro-frontend migration needs, in a codebase small enough to read in 15 minutes.

```
                 Browser
                    │
        host (port 5000): router · Redux store · tenant config
           │                                   │
  dashboard remote (5001)              profile remote (5002)
           └──── one shared React, react-redux and Redux Toolkit ────┘
                    @demo/ui: shared components and one stylesheet
```

## What it demonstrates

| Pattern | Where to look |
| --- | --- |
| **Per-tenant composition.** Each client loads only its own remotes. The `globex` tenant never downloads any dashboard file, not even `remoteEntry.js`. | `apps/host/src/tenants.js` |
| **Shared singletons.** React, react-redux and Redux Toolkit load once and are shared by every app, so hooks and context work across remotes. | `shared` in each `vite.config.js` |
| **Remotes own their Redux slices.** The host adds a remote's reducer to the one store when that remote loads. The dashboard reads the name saved by the profile remote. | `apps/host/src/store.js`, `RemoteRoute.jsx` |
| **Failure isolation.** If a remote is down, only its page shows an error; the shell and other remotes keep working. | `RemoteBoundary` in `RemoteRoute.jsx` |
| **Shared component library.** Per-component subpath exports (`@demo/ui/Button`), so importing one component never pulls in another. | `packages/ui` |
| **Standalone remotes.** Each remote also runs on its own with a local store, for fast development. | `apps/*/src/main.jsx` |

## Run it

Needs Node.js 20 or newer.

```bash
npm install
npm run demo
```

Then open:

- http://localhost:5000/?tenant=acme : both remotes
- http://localhost:5000/?tenant=globex : profile only (check the Network tab: nothing from port 5001)

Run one remote on its own:

```bash
npm run dev -w dashboard
```

## Structure

```
apps/
  host/        shell: routing, store, tenant config, remote loading
  dashboard/   remote, exposes ./App and its Redux slice
  profile/     remote, exposes ./App and its Redux slice
packages/
  ui/          shared components and styles
```

## Taking this to production

- Pick the tenant from the subdomain, and read remote URLs from per-environment config instead of `localhost` ports.
- Serve each `remoteEntry.js` with `Cache-Control: no-cache`, and other assets with long-lived caching.
- Pin the exact React version across all apps. A patch-version mismatch can break the shared singleton and crash every hook.
- Persist store slices with placeholders for remotes that load later, so a page refresh keeps the session.

## Stack

React 19 · Vite 8 · `@module-federation/vite` · Redux Toolkit · React Router 7

## License

MIT
