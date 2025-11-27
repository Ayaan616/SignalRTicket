// src/redux/store.ts

import { configureStore } from '@reduxjs/toolkit';
import ticketReducer from './tickets/ticketSlice'; // We will create this next

export const store = configureStore({
  reducer: {
    tickets: ticketReducer,
    // Add other reducers here
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {tickets: TicketsState, ...}
export type AppDispatch = typeof store.dispatch;