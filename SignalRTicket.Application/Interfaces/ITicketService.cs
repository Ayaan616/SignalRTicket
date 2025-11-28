using SignalRTicket.Domain.Entities;

namespace SignalRTicket.Application.Interfaces
{
    public interface ITicketService
    {
        List<Ticket> GetAllTickets();
        Task<List<Ticket>> AddNewDummyTicketAsync();
    }
}
