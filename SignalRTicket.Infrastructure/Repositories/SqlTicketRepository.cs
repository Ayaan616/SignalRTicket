using SignalRTicket.Application.Interfaces;
using SignalRTicket.Domain.Entities;
using SignalRTicket.Infrastructure.Data;

namespace SignalRTicket.Infrastructure.Repositories
{
    public class SqlTicketRepository : ITicketRepository
    {
        private readonly TicketDbContext _context;

        public SqlTicketRepository(TicketDbContext context)
        {
            _context = context;
        }

        public List<Ticket> GetAll()
        {
            return _context.Tickets.OrderByDescending(t => t.CreatedAt).ToList();
        }

        public void Add(Ticket ticket)
        {
            _context.Tickets.Add(ticket);
            _context.SaveChanges();
        }
    }
}
