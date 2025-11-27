using Microsoft.AspNetCore.SignalR;
using SignalRTicketApi.Models;

namespace SignalRTicketApi.Hubs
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
