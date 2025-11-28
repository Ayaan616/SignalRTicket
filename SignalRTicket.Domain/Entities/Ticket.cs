namespace SignalRTicket.Domain.Entities
{
    public class Ticket
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string Status { get; set; } = "Open"; // e.g., Open, In Progress, Closed
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
