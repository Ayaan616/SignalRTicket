# Use the official .NET SDK image to build the app
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /app

# Copy csproj files and restore dependencies
COPY SignalRTicket.sln .

COPY SignalRTicket/*.csproj ./SignalRTicket/
COPY SignalRTicket.Domain/*.csproj ./SignalRTicket.Domain/
COPY SignalRTicket.Application/*.csproj ./SignalRTicket.Application/
COPY SignalRTicket.Infrastructure/*.csproj ./SignalRTicket.Infrastructure/



RUN dotnet restore

# Copy the rest of the source code
COPY . .

# Build and publish the application
WORKDIR /app/SignalRTicket
RUN dotnet publish SignalRTicket.csproj -c Release -o /app/out


# Use the official ASP.NET Core runtime image
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS runtime
WORKDIR /app
COPY --from=build /app/out .

# Expose the port
EXPOSE 8080

# Start the application
ENTRYPOINT ["dotnet", "SignalRTicket.dll"]
