import { Component, lazy, Suspense, useMemo } from 'react';
import Card from '@demo/ui/Card';
import { loadRemoteApp, remotes } from './tenants.js';
import { injectReducer } from './store.js';

// Loads a remote, registers its Redux slice, then renders its default export.
const cache = {};
function lazyRemote(id) {
  cache[id] ??= lazy(async () => {
    const mod = await loadRemoteApp(id);
    if (mod.reducer) injectReducer(mod.sliceName ?? id, mod.reducer);
    return { default: mod.default };
  });
  return cache[id];
}

// If a remote is down, only its page fails; the shell and other remotes keep working.
class RemoteBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <Card title={`${remotes[this.props.id].label} is unavailable`}>
          <p>The {this.props.id} remote could not be loaded. Is it running? ({String(this.state.error.message)})</p>
        </Card>
      );
    }
    return this.props.children;
  }
}

export default function RemoteRoute({ id }) {
  const Remote = useMemo(() => lazyRemote(id), [id]);
  return (
    // key resets the boundary per remote, so one remote's error doesn't stick to the next page.
    <RemoteBoundary key={id} id={id}>
      <Suspense fallback={<p>Loading {remotes[id].label}…</p>}>
        <Remote />
      </Suspense>
    </RemoteBoundary>
  );
}
