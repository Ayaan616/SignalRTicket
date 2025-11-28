

import { createSlice, type PayloadAction } from '@reduxjs/toolkit';


export interface Ticket {
  id: number;
  title: string;
  description: string;
  status: string;
  createdAt: string;
}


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

    fetchTicketsRequest: (state) => {
      state.isLoading = true;
      state.error = null;
    },


    updateTickets: (state, action: PayloadAction<Ticket[]>) => {
      state.tickets = action.payload;
      state.isLoading = false;
    },

    fetchTicketsFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
    },
  },
});

// Export actions and the reducer
export const { fetchTicketsRequest, updateTickets, fetchTicketsFailure } = ticketSlice.actions;
export default ticketSlice.reducer;