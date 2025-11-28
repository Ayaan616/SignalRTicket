using SignalRTicket.Application.Interfaces;
using System.Net.Http.Json;

namespace SignalRTicket.Infrastructure.ExternalServices
{
    public class JsonPlaceholderTicketService : IExternalTicketService
    {
        private readonly HttpClient _httpClient;
        private readonly Random _random = new Random();

        public JsonPlaceholderTicketService(HttpClient httpClient)
        {
            _httpClient = httpClient;
        }

        public async Task<(string Title, string Description)> FetchRandomTicketDataAsync()
        {
            try
            {
                int randomId = _random.Next(1, 101);
                var post = await _httpClient.GetFromJsonAsync<PostDto>($"https://jsonplaceholder.typicode.com/posts/{randomId}");
                return (post?.title ?? "Unknown Title", post?.body ?? "No Description");
            }
            catch
            {
                return ("External Service Error", "Could not fetch data from JsonPlaceholder.");
            }
        }

        private class PostDto
        {
            public string title { get; set; }
            public string body { get; set; }
        }
    }
}
