// src/components/TicketList.tsx

import React, { useEffect } from 'react';
import axios from 'axios';
import { useAppDispatch, useAppSelector } from '../redux/hooks'; 
import { 
  fetchTicketsRequest, 
  updateTickets, 
  fetchTicketsFailure,
  type Ticket 
} from '../redux/tickets/ticketSlice'; 
import { 
  startSignalRConnection, 
  stopSignalRConnection 
} from '../services/signalRService';

// 🚨 IMPORT THE CSS HERE 🚨
import './TicketList.css'; 

const API_URL = 'https://localhost:7255/api/Ticket'; 

const TicketList: React.FC = () => {
  // Use typed hooks for dispatch and selector
  const dispatch = useAppDispatch();
  const { tickets, isLoading, error } = useAppSelector(state => state.tickets); 

  // Function for the initial HTTP data fetch
  const initialDataFetch = async () => {
    dispatch(fetchTicketsRequest());
    try {
      // Use Axios generic type for response data (Ticket[])
      const response = await axios.get<Ticket[]>(API_URL); 
      // Use updateTickets for the initial successful load
      dispatch(updateTickets(response.data)); 
    } catch (err) {
      console.error("Initial data fetch error:", err);
      const errorMessage = axios.isAxiosError(err) 
        ? err.message 
        : 'An unknown error occurred during fetch.';
      dispatch(fetchTicketsFailure(errorMessage));
    }
  };

  useEffect(() => {
    // 1. Initial Data Load (Standard HTTP GET)
    initialDataFetch();

    // 2. Start SignalR Connection (Real-time listener)
    startSignalRConnection(dispatch);

    // 3. Cleanup: Stop the SignalR connection when the component unmounts
    return () => {
      stopSignalRConnection();
    };
  }, [dispatch]);

  // --- Rendering Logic ---

  if (isLoading) {
    return <div className="loading-state">⏳ Loading tickets...</div>;
  }

  if (error) {
    return <div className="error-state">🚨 Error connecting to API/SignalR: {error}</div>;
  }

  return (
    <div className="ticket-list-container">
      <h2>Real-Time Ticket Dashboard (Vite + TS + SignalR)</h2>
      
      <div className="status-bar">
        **Total Tickets:** **{tickets.length}**
        <span className="live-indicator">LIVE</span>
      </div>

      {/* This uses the CSS Grid setup from TicketList.css for wrapping cards */}
      <ul className="ticket-list">
        {tickets.map(ticket => (
          // Add status class for styling (e.g., status-Open)
          <li key={ticket.id} className={`ticket-item status-${ticket.status.replace(/\s/g, '-')}`}>
            <div className="ticket-header">
              **ID:** {ticket.id}
              <span className={`status-tag status-${ticket.status.replace(/\s/g, '-')}`}>
                {ticket.status}
              </span>
            </div>
            <div className="ticket-title">{ticket.title}</div>
            <div className="ticket-description">{ticket.description}</div>
            <small>Created: {new Date(ticket.createdAt).toLocaleTimeString()}</small>
          </li>
        ))}
      </ul>
      
      <p style={{textAlign: 'center', marginTop: '20px', fontSize: '0.9rem'}}>
        ***To test the real-time refresh, manually POST to `https://localhost:7255/api/Ticket/refresh`***
      </p>
    </div>
  );
};

export default TicketList;