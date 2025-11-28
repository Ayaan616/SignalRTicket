using SignalRTicket.Domain.Entities;

namespace SignalRTicket.Application.Interfaces
{
    public interface ITicketRepository
    {
        List<Ticket> GetAll();
        void Add(Ticket ticket);
    }
}
