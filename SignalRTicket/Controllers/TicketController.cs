using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using SignalRTicket.Application.Interfaces;
using SignalRTicket.Domain.Entities;
using SignalRTicket.Hubs;

namespace SignalRTicket.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TicketController : ControllerBase
    {
        private readonly ITicketService _ticketService;
        private readonly IHubContext<TicketHub, ITicketClient> _hubContext;

        public TicketController(ITicketService ticketService, IHubContext<TicketHub, ITicketClient> hubContext)
        {
            _ticketService = ticketService;
            _hubContext = hubContext;
        }

        [HttpGet]
        public ActionResult<IEnumerable<Ticket>> GetTickets()
        {
            var tickets = _ticketService.GetAllTickets();
            return Ok(tickets);
        }

        [HttpPost("refresh")]
        public async Task<IActionResult> TriggerRefresh()
        {
            var latestTickets = await _ticketService.AddNewDummyTicketAsync();
            // Broadcast the full list to all connected clients
            await _hubContext.Clients.All.TicketsRefreshed(latestTickets);
            return Ok(new { Message = "Ticket created and broadcasted." });
        }
    }
}
