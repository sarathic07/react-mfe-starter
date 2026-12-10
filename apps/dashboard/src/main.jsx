// Standalone mode: run this remote on its own (npm run dev -w dashboard) with a local store.
import { createRoot } from 'react-dom/client';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import '@demo/ui/styles.css';
import App, { reducer, sliceName } from './App.jsx';

const store = configureStore({ reducer: { [sliceName]: reducer } });

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <main style={{ maxWidth: 720, margin: '32px auto' }}>
      <App />
    </main>
  </Provider>,
);
