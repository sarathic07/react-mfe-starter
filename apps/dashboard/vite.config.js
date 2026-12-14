import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';

const origin = process.env.REMOTE_ORIGIN ?? 'http://localhost:5001';

export default defineConfig(({ command }) => ({
  // Absolute base in builds, so chunk URLs resolve to this remote even when the host loads them.
  base: command === 'build' ? `${origin}/` : '/',
  plugins: [
    react(),
    federation({
      name: 'dashboard',
      filename: 'remoteEntry.js',
      exposes: { './App': './src/App.jsx' },
      dts: false, // plain JavaScript project: no federated type generation
      shared: {
        react: { singleton: true },
        'react-dom': { singleton: true },
        'react-redux': { singleton: true },
        '@reduxjs/toolkit': { singleton: true },
      },
    }),
  ],
  server: { origin },
  build: { target: 'esnext' },
}));
