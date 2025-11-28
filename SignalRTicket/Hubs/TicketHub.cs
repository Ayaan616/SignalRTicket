using Microsoft.AspNetCore.SignalR;
using SignalRTicket.Domain.Entities;



namespace SignalRTicket.Hubs

{
    public interface ITicketClient
    {
        // The client must listen for this method name: "TicketsRefreshed"
        Task TicketsRefreshed(List<Ticket> tickets);
    }

    public class TicketHub : Hub<ITicketClient>
    {
        // No server-side methods are needed for this simple broadcast setup.
    }
}
