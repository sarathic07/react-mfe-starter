import { createSlice } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import Button from '@demo/ui/Button';
import Card from '@demo/ui/Card';

// The remote owns its slice. The host injects it into the shared store when this module loads.
const slice = createSlice({
  name: 'dashboard',
  initialState: {
    tasks: [
      { id: 1, title: 'Review open enrollment changes', done: false },
      { id: 2, title: 'Approve new hire requests', done: true },
      { id: 3, title: 'Export monthly claims report', done: false },
    ],
  },
  reducers: {
    toggle(state, action) {
      const task = state.tasks.find((t) => t.id === action.payload);
      if (task) task.done = !task.done;
    },
  },
});

export const sliceName = slice.name;
export const reducer = slice.reducer;

export default function DashboardApp() {
  const tasks = useSelector((s) => s.dashboard?.tasks ?? []);
  // Read from another remote's slice through the one shared store.
  const userName = useSelector((s) => s.profile?.name);
  const dispatch = useDispatch();
  const open = tasks.filter((t) => !t.done).length;

  return (
    <Card title={`Dashboard${userName ? ` for ${userName}` : ''}`}>
      <p>{open} of {tasks.length} tasks open. This page is the <b>dashboard</b> remote, served from <code>{new URL(import.meta.url).host}</code>.</p>
      <ul>
        {tasks.map((t) => (
          <li key={t.id} style={{ marginBottom: 8 }}>
            <span style={{ textDecoration: t.done ? 'line-through' : 'none', marginRight: 12 }}>{t.title}</span>
            <Button variant="ghost" onClick={() => dispatch(slice.actions.toggle(t.id))}>
              {t.done ? 'Reopen' : 'Done'}
            </Button>
          </li>
        ))}
      </ul>
    </Card>
  );
}
