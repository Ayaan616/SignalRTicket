using SignalRTicket.Application.Interfaces;
using SignalRTicket.Domain.Entities;

namespace SignalRTicket.Application.Services
{
    public class TicketService : ITicketService
    {
        private readonly ITicketRepository _ticketRepository;
        private readonly IExternalTicketService _externalTicketService;

        public TicketService(ITicketRepository ticketRepository, IExternalTicketService externalTicketService)
        {
            _ticketRepository = ticketRepository;
            _externalTicketService = externalTicketService;
        }

        public List<Ticket> GetAllTickets()
        {
            return _ticketRepository.GetAll();
        }

        public async Task<List<Ticket>> AddNewDummyTicketAsync()
        {
            var (title, description) = await _externalTicketService.FetchRandomTicketDataAsync();

            var newTicket = new Ticket
            {
                Title = title,
                Description = description,
                Status = "New",
                CreatedAt = DateTime.UtcNow
            };

            _ticketRepository.Add(newTicket);
            return _ticketRepository.GetAll();
        }
    }
}
