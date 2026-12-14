import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { remotes, tenants } from './tenants.js';
import RemoteRoute from './RemoteRoute.jsx';

export default function App({ tenantId }) {
  const tenant = tenants[tenantId];
  const query = `?tenant=${tenantId}`;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', minHeight: '100vh' }}>
      <nav aria-label="Main" style={{ background: '#1c2230', color: '#fff', padding: 20 }}>
        <p style={{ margin: '0 0 4px', fontWeight: 700 }}>{tenant.label}</p>
        <p style={{ margin: '0 0 20px', fontSize: 13, opacity: 0.7 }}>host · {window.location.host}</p>
        {tenant.modules.map((id) => (
          <NavLink
            key={id}
            to={`/${id}${query}`}
            style={({ isActive }) => ({ display: 'block', padding: '8px 0', color: isActive ? '#9bb5f5' : '#fff' })}
          >
            {remotes[id].label}
          </NavLink>
        ))}
        <hr style={{ borderColor: '#3a4255', margin: '20px 0' }} />
        <p style={{ fontSize: 13, opacity: 0.7, margin: '0 0 6px' }}>Switch tenant</p>
        {Object.entries(tenants).map(([id, t]) => (
          // A full page load, as a different subdomain would be.
          <a key={id} href={`/?tenant=${id}`} style={{ display: 'block', color: id === tenantId ? '#9bb5f5' : '#fff', fontSize: 14 }}>
            {t.label}
          </a>
        ))}
      </nav>
      <main style={{ padding: 32, maxWidth: 760 }}>
        <Routes>
          {tenant.modules.map((id) => (
            <Route key={id} path={`/${id}`} element={<RemoteRoute id={id} />} />
          ))}
          <Route path="*" element={<Navigate to={`/${tenant.modules[0]}${query}`} replace />} />
        </Routes>
      </main>
    </div>
  );
}
