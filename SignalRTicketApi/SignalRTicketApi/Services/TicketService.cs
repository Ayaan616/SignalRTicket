using SignalRTicketApi.Models;

namespace SignalRTicketApi.Services
{
    public static class TicketService
    {
        private static List<Ticket> _tickets = new List<Ticket>
        {
            new Ticket { Id = 1, Title = "Login Button Issue", Description = "Login button is unresponsive on mobile.", Status = "Open", CreatedAt = DateTime.UtcNow.AddMinutes(-10)},
            new Ticket { Id = 2, Title = "API Latency Spike", Description = "Reported slow response times on /api/data endpoint.", Status = "In Progress", CreatedAt = DateTime.UtcNow.AddMinutes(-5)},
            new Ticket { Id = 3, Title = "Documentation Request", Description = "Need updated docs for the new user management feature.", Status = "Closed", CreatedAt = DateTime.UtcNow.AddMinutes(-20)},
        };
        private static int _nextId = 4;

        public static List<Ticket> GetAllTickets() => _tickets.OrderByDescending(t => t.CreatedAt).ToList();

        // This method simulates a new ticket being created and returns the updated list.
        public static List<Ticket> AddNewDummyTicket()
        {
            var newTicket = new Ticket
            {
                Id = _nextId++,
                Title = $"New Real-Time Ticket #{_nextId - 1}",
                Description = $"This ticket was added at {DateTime.Now:T} and triggers a SignalR refresh.",
                Status = "New"
            };

            _tickets.Insert(0, newTicket); // Add to the start to show up first
            return GetAllTickets();
        }
    }
}
