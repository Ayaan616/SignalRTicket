# SignalRTicket

A full-stack real-time ticketing application built with ASP.NET Core, SignalR, React, and SQL Server. Features real-time updates, Clean Architecture, and supports both Docker Compose and Kubernetes deployment.

## Tech Stack

- **Backend**: ASP.NET Core 8.0, SignalR, Entity Framework Core
- **Frontend**: React 19, TypeScript, Fluent UI, Redux Toolkit, Vite
- **Database**: SQL Server 2022
- **Architecture**: Clean Architecture (Domain, Application, Infrastructure layers)

## Prerequisites

- **Docker Desktop** with Kubernetes enabled (for K8s deployment)
- **Git**

## Quick Start with Docker Compose

Run the entire application stack with a single command:

```bash
docker compose up -d
```

### Services
- **Frontend**: http://localhost:5173
- **API**: http://localhost:7255/api/Ticket
- **Swagger**: http://localhost:7255/swagger
- **SQL Server**: localhost:1433

### Stopping the Application
```bash
docker compose down
```

### Viewing Logs
```bash
docker compose logs -f
```

## Kubernetes Deployment

### 1. Enable Kubernetes
Ensure Kubernetes is enabled in Docker Desktop settings.

### 2. Build Docker Images
```bash
docker build -t signalrticket-api:latest -f SignalRTicket/Dockerfile .
docker build -t signalrticket-frontend:latest signalr-client
```

### 3. Deploy to Kubernetes
```bash
kubectl apply -f k8s/
```

This creates:
- **Namespace**: `signalrticket`
- **SQL Server**: 1 pod with persistent storage (5Gi PVC)
- **API**: 1 pod
- **Frontend**: 3 pods (load balanced)

### 4. Verify Deployment
```bash
kubectl get pods -n signalrticket
kubectl get services -n signalrticket
```

All pods should show `Running` status.

### Access the Application
- **Frontend**: http://localhost:5173
- **API**: http://localhost:7255/api/Ticket

### Useful Kubernetes Commands

**View all resources:**
```bash
kubectl get all -n signalrticket
```

**Check logs:**
```bash
kubectl logs -n signalrticket deployment/signalrticket-api
kubectl logs -n signalrticket deployment/signalrticket-frontend
```

**Scale frontend:**
```bash
kubectl scale deployment signalrticket-frontend --replicas=5 -n signalrticket
```

**Delete deployment:**
```bash
kubectl delete namespace signalrticket
```

## Project Structure

```
SignalRTicket/
├── SignalRTicket/              # API Project
│   ├── Controllers/            # REST endpoints
│   ├── Hubs/                   # SignalR hubs
│   └── Program.cs              # App configuration
├── SignalRTicket.Domain/       # Domain entities
├── SignalRTicket.Application/  # Business logic & services
├── SignalRTicket.Infrastructure/ # Data access & external services
├── signalr-client/             # React frontend
│   └── src/
│       ├── components/         # React components
│       ├── redux/              # State management
│       └── services/           # SignalR client
├── k8s/                        # Kubernetes manifests
└── docker-compose.yml          # Docker Compose config
```

## Database Connection

**ADO.NET Connection String** (from host machine):
```
Server=localhost,1433;Database=TicketDb;User Id=sa;Password=YourStrong@Password;TrustServerCertificate=True;
```

**From Docker/Kubernetes** (internal):
```
Server=sqlserver;Database=TicketDb;User Id=sa;Password=YourStrong@Password;TrustServerCertificate=True;
```

## Features

- ✅ Real-time ticket updates via SignalR
- ✅ Clean Architecture with separation of concerns
- ✅ Persistent SQL Server storage
- ✅ Modern React UI with Fluent Design
- ✅ Docker & Kubernetes ready
- ✅ Load balanced frontend (3 replicas in K8s)
- ✅ Automatic database creation with retry logic

## Development

### Run Locally (without Docker)

**Backend:**
```bash
cd SignalRTicket
dotnet restore
dotnet run
```

**Frontend:**
```bash
cd signalr-client
npm install
npm run dev
```

## Troubleshooting

### Database Connection Issues
The API includes retry logic with exponential backoff. If you see connection errors, wait ~30 seconds for SQL Server to initialize.

### Port Already in Use
Ensure ports 5173, 7255, and 1433 are available on your machine.

### Kubernetes Pods Not Starting
```bash
kubectl describe pod <pod-name> -n signalrticket
kubectl logs <pod-name> -n signalrticket
```

## License

This project is for educational purposes.
