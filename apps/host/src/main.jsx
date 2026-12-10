import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import '@demo/ui/styles.css';
import App from './App.jsx';
import { store } from './store.js';
import { currentTenant, registerTenantRemotes } from './tenants.js';

const tenantId = currentTenant();
registerTenantRemotes(tenantId);

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <BrowserRouter>
      <App tenantId={tenantId} />
    </BrowserRouter>
  </Provider>,
);
