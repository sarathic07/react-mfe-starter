import { useState } from 'react';
import { createSlice } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import Button from '@demo/ui/Button';
import Card from '@demo/ui/Card';

// The remote owns its slice. The host injects it into the shared store when this module loads.
const slice = createSlice({
  name: 'profile',
  initialState: { name: 'Alex Morgan', email: 'alex@example.com' },
  reducers: {
    save(state, action) {
      Object.assign(state, action.payload);
    },
  },
});

export const sliceName = slice.name;
export const reducer = slice.reducer;

export default function ProfileApp() {
  const profile = useSelector((s) => s.profile);
  const dispatch = useDispatch();
  const [draft, setDraft] = useState(profile ?? { name: '', email: '' });

  return (
    <Card title="My profile">
      <p>This page is the <b>profile</b> remote, served from <code>{new URL(import.meta.url).host}</code>. Save a name, then open the dashboard: it reads the same store.</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          dispatch(slice.actions.save(draft));
        }}
        style={{ display: 'grid', gap: 10, maxWidth: 360 }}
      >
        <label>
          Name
          <input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} style={{ display: 'block', width: '100%' }} />
        </label>
        <label>
          Email
          <input type="email" value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} style={{ display: 'block', width: '100%' }} />
        </label>
        <div>
          <Button type="submit">Save</Button>
        </div>
      </form>
    </Card>
  );
}
