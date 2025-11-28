import * as signalR from "@microsoft/signalr";
import { MessagePackHubProtocol } from "@microsoft/signalr-protocol-msgpack";
import type { AppDispatch } from '../redux/store';
import { updateTickets, type Ticket } from '../redux/tickets/ticketSlice';

let connection: signalR.HubConnection | null = null;
const SIGNALR_HUB_URL = "http://localhost:7255/hubs/tickets";


export const startSignalRConnection = (dispatch: AppDispatch) => {
  if (connection) {
    console.warn("SignalR connection already exists.");
    return;
  }

  connection = new signalR.HubConnectionBuilder()
    .withUrl(SIGNALR_HUB_URL)
    .withHubProtocol(new MessagePackHubProtocol())
    .withAutomaticReconnect()
    .build();

  connection.on("TicketsRefreshed", (incomingTickets: any[]) => {
    console.log("🚀 Received real-time ticket update via SignalR:", incomingTickets);

    // Normalize data: MessagePack sends PascalCase and Date objects, but Redux wants camelCase and strings.
    const normalizedTickets: Ticket[] = incomingTickets.map(t => ({
      id: t.Id || t.id,
      title: t.Title || t.title,
      description: t.Description || t.description,
      status: t.Status || t.status,
      createdAt: t.CreatedAt ? new Date(t.CreatedAt).toISOString() : (t.createdAt || new Date().toISOString())
    }));

    dispatch(updateTickets(normalizedTickets));
  });

  connection.start()
    .then(() => console.log("✅ SignalR Connection Started!"))
    .catch(err => console.error("❌ SignalR Connection Error: ", err));
};

export const stopSignalRConnection = () => {
  if (connection) {
    connection.stop()
      .then(() => console.log("🛑 SignalR Connection Stopped."))
      .catch(err => console.error("Error stopping connection:", err));
    connection = null;
  }
};