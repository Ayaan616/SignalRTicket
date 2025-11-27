// src/services/signalRService.ts

import * as signalR from "@microsoft/signalr";
import type { AppDispatch } from '../redux/store'; // Import the typed dispatch
 // Import the typed dispatch
import { updateTickets, type Ticket } from '../redux/tickets/ticketSlice'; 

let connection: signalR.HubConnection | null = null;
const SIGNALR_HUB_URL = "https://localhost:7255/hubs/tickets"; 

/**
 * Starts the SignalR connection and sets up the listener.
 * @param {AppDispatch} dispatch - The Redux store's typed dispatch function.
 */
export const startSignalRConnection = (dispatch: AppDispatch) => {
  if (connection) {
    console.warn("SignalR connection already exists.");
    return;
  }
  
  connection = new signalR.HubConnectionBuilder()
    .withUrl(SIGNALR_HUB_URL) 
    .withAutomaticReconnect()
    .build();

  // Define the listener with the Ticket[] type
  connection.on("TicketsRefreshed", (newTickets: Ticket[]) => {
    console.log("🚀 Received real-time ticket update via SignalR:", newTickets);
    // Dispatch the Redux action using the typed action creator
    dispatch(updateTickets(newTickets));
  });

  connection.start()
    .then(() => console.log("✅ SignalR Connection Started!"))
    .catch(err => console.error("❌ SignalR Connection Error: ", err));
};

/**
 * Stops the SignalR connection.
 */
export const stopSignalRConnection = () => {
    if (connection) {
        connection.stop()
            .then(() => console.log("🛑 SignalR Connection Stopped."))
            .catch(err => console.error("Error stopping connection:", err));
        connection = null;
    }
};