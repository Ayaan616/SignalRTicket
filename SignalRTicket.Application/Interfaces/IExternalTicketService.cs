namespace SignalRTicket.Application.Interfaces
{
    public interface IExternalTicketService
    {
        Task<(string Title, string Description)> FetchRandomTicketDataAsync();
    }
}
