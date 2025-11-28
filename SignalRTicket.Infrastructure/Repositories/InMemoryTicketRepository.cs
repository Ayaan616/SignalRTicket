using SignalRTicket.Application.Interfaces;
using SignalRTicket.Domain.Entities;
using System.Text.Json;

namespace SignalRTicket.Infrastructure.Repositories
{
    public class InMemoryTicketRepository : ITicketRepository
    {
        private readonly string _filePath;
        private List<Ticket> _tickets;
        private int _nextId = 1;

        public InMemoryTicketRepository()
        {
            // Ensure the data directory exists
            var dataDir = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "data");
            if (!Directory.Exists(dataDir))
            {
                Directory.CreateDirectory(dataDir);
            }

            _filePath = Path.Combine(dataDir, "tickets.json");
            _tickets = LoadTickets();
            
            if (_tickets.Any())
            {
                _nextId = _tickets.Max(t => t.Id) + 1;
            }
        }

        public List<Ticket> GetAll()
        {
            return _tickets.OrderByDescending(t => t.CreatedAt).ToList();
        }

        public void Add(Ticket ticket)
        {
            ticket.Id = _nextId++;
            _tickets.Insert(0, ticket);
            SaveTickets();
        }

        private List<Ticket> LoadTickets()
        {
            if (!File.Exists(_filePath))
            {
                return new List<Ticket>
                {
                    new Ticket { Id = 1, Title = "Login Button Issue", Description = "Login button is unresponsive on mobile.", Status = "Open", CreatedAt = DateTime.UtcNow.AddMinutes(-10)},
                    new Ticket { Id = 2, Title = "API Latency Spike", Description = "Reported slow response times on /api/data endpoint.", Status = "In Progress", CreatedAt = DateTime.UtcNow.AddMinutes(-5)},
                    new Ticket { Id = 3, Title = "Documentation Request", Description = "Need updated docs for the new user management feature.", Status = "Closed", CreatedAt = DateTime.UtcNow.AddMinutes(-20)},
                };
            }

            try
            {
                var json = File.ReadAllText(_filePath);
                return JsonSerializer.Deserialize<List<Ticket>>(json) ?? new List<Ticket>();
            }
            catch
            {
                return new List<Ticket>();
            }
        }

        private void SaveTickets()
        {
            var json = JsonSerializer.Serialize(_tickets, new JsonSerializerOptions { WriteIndented = true });
            File.WriteAllText(_filePath, json);
        }
    }
}
