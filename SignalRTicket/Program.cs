using SignalRTicket.Hubs;
using Microsoft.AspNetCore.ResponseCompression;
using SignalRTicket.Application.Interfaces;
using SignalRTicket.Application.Services;
using SignalRTicket.Infrastructure.Repositories;
using SignalRTicket.Infrastructure.ExternalServices;
using SignalRTicket.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;


var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddSignalR()
    .AddMessagePackProtocol();

// Register Application Services
builder.Services.AddScoped<ITicketService, TicketService>();

// Database Context
builder.Services.AddDbContext<TicketDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// Register Infrastructure Services
builder.Services.AddScoped<ITicketRepository, SqlTicketRepository>();
builder.Services.AddHttpClient<IExternalTicketService, JsonPlaceholderTicketService>();


builder.Services.AddResponseCompression(opts =>
{
    opts.MimeTypes = ResponseCompressionDefaults.MimeTypes.Concat(
        new[] { "application/octet-stream" });
});

builder.Services.AddCors(options =>
{
    options.AddPolicy("CorsPolicy", policy =>
    {
        policy.WithOrigins("http://localhost:5173") // <-- Your React App's URL
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials(); // <-- ESSENTIAL for SignalR
    });
});

var app = builder.Build();

// Ensure Database is Created (with retry for Kubernetes)
using (var scope = app.Services.CreateScope())
{
    var dbContext = scope.ServiceProvider.GetRequiredService<TicketDbContext>();
    var logger = scope.ServiceProvider.GetRequiredService<ILogger<Program>>();
    
    int retries = 10;
    int delay = 2000; // Start with 2 seconds
    
    for (int i = 0; i < retries; i++)
    {
        try 
        {
            logger.LogInformation($"Attempting to create database (attempt {i + 1}/{retries})...");
            dbContext.Database.EnsureCreated();
            logger.LogInformation("Database created successfully!");
            break;
        }
        catch (Exception ex)
        {
            logger.LogWarning($"Database creation attempt {i + 1} failed: {ex.Message}");
            
            if (i < retries - 1)
            {
                logger.LogInformation($"Retrying in {delay}ms...");
                Thread.Sleep(delay);
                delay *= 2; // Exponential backoff
            }
            else
            {
                logger.LogError($"Database creation failed after {retries} attempts: {ex.Message}");
                throw; // Re-throw on final attempt
            }
        }
    }
}

// Configure the HTTP request pipeline.

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseResponseCompression();

app.UseCors("CorsPolicy");

app.UseAuthorization();

app.MapControllers();

app.MapHub<TicketHub>("/hubs/tickets");

app.Run();
