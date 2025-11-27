using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using SignalRTicketApi.Hubs;
using SignalRTicketApi.Models;
using SignalRTicketApi.Services;
using System.Net.Sockets;

namespace SignalRTicket.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TicketController : ControllerBase
    {
        private readonly IHubContext<TicketHub, ITicketClient> _hubContext;

        public TicketController(IHubContext<TicketHub, ITicketClient> hubContext)
        {
            _hubContext = hubContext;
        }

        // 1. HTTP Endpoint for Initial Data Load (The React component will call this ONCE)
        [HttpGet]
        [ProducesResponseType(typeof(IEnumerable<Ticket>), 200)]
        public ActionResult<IEnumerable<Ticket>> GetTickets()
        {
            var tickets = TicketService.GetAllTickets();
            return Ok(tickets);
        }

        // 2. HTTP Endpoint to TRIGGER a SignalR Push (Call this multiple times to test refresh)
        [HttpPost("refresh")]
        public async Task<IActionResult> TriggerRefresh()
        {
            // Simulate a backend change (new ticket created)
            var latestTickets = TicketService.AddNewDummyTicket();

            // Push the new data to ALL connected React clients via SignalR
            // The method name "TicketsRefreshed" must match the method in ITicketClient
            await _hubContext.Clients.All.TicketsRefreshed(latestTickets);

            return Ok(new { Message = $"Real-time push sent. Total tickets: {latestTickets.Count}" });
        }
    }
}
