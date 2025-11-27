// src/redux/tickets/ticketSlice.ts

import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

// 1. Define the TypeScript type for your Ticket model
export interface Ticket {
  id: number;
  title: string;
  description: string;
  status: string;
  createdAt: string;
}

// 2. Define the TypeScript type for the component state
export interface TicketsState {
  tickets: Ticket[];
  isLoading: boolean;
  error: string | null;
}

const initialState: TicketsState = {
  tickets: [],
  isLoading: false,
  error: null,
};

export const ticketSlice = createSlice({
  name: 'tickets',
  initialState,
  reducers: {
    // Action for starting the HTTP fetch
    fetchTicketsRequest: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    // Action for successful HTTP fetch or SignalR update
    // Both use the same logic to update the data
    updateTickets: (state, action: PayloadAction<Ticket[]>) => {
      state.tickets = action.payload;
      state.isLoading = false;
    },
    // Action for failed HTTP fetch
    fetchTicketsFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
    },
  },
});

// Export actions and the reducer
export const { fetchTicketsRequest, updateTickets, fetchTicketsFailure } = ticketSlice.actions;
export default ticketSlice.reducer;