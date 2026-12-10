import { combineReducers, configureStore } from '@reduxjs/toolkit';

// One store for the whole platform. Remotes bring their own slices,
// and the host adds each one when that remote loads.
const reducers = {
  shell: (state = { startedAt: Date.now() }) => state,
};

export const store = configureStore({ reducer: combineReducers(reducers) });

export function injectReducer(key, reducer) {
  if (reducers[key]) return;
  reducers[key] = reducer;
  store.replaceReducer(combineReducers(reducers));
}
