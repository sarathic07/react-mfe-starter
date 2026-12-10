import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'host',
      // No static remotes: the host registers only the current tenant's remotes at runtime
      // (src/tenants.js), so other tenants' remotes are never fetched, not even remoteEntry.js.
      remotes: {},
      dts: false, // plain JavaScript project: no federated type generation
      shared: {
        react: { singleton: true },
        'react-dom': { singleton: true },
        'react-redux': { singleton: true },
        '@reduxjs/toolkit': { singleton: true },
      },
    }),
  ],
  build: { target: 'esnext' },
});
