# Qwen Angular Login

A full-stack login/logout app with ASP.NET Core Web API backend and Angular frontend.

## Tech Stack

- **Backend**: ASP.NET Core Web API (.NET 11), cookie-based authentication
- **Frontend**: Angular (standalone components, signals)
- **Database**: PostgreSQL 18 with EF Core and Npgsql

## Prerequisites

- .NET 11 SDK
- Node.js 20+
- PostgreSQL 18 running on `localhost:5433`

## Setup

### 1. Database

Make sure PostgreSQL is running on port `5433` with:
- Database: `qwen_login`
- Username: `postgres`
- Password: your PostgreSQL password

### 2. Backend (API)

Set the required secrets before running:

```bash
cd api
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Host=localhost;Port=5433;Database=qwen_login;Username=postgres;Password=<your-password>"
dotnet user-secrets set "Seed:AdminPassword" "<your-password>"
```

Then start the API:

```bash
dotnet run
```

The API starts on **http://localhost:5180**.

### 3. Frontend (Angular)

```bash
cd client
npm install
npm start
```

The Angular dev server starts on **http://localhost:4200**. The proxy config forwards `/api` requests to the backend.

## Build Verification

```bash
# Backend
cd api
dotnet build

# Frontend
cd client
npm run build
```

## Test User

A default admin user is seeded in the database:

- **Username**: `admin`
- **Password**: the value set via `Seed:AdminPassword` in user secrets

## API Endpoints

| Method | Endpoint | Auth Required | Description |
|--------|----------|:------------:|-------------|
| POST   | /api/auth/login | No | Login with username/password |
| POST   | /api/auth/logout | Yes | Logout (clears auth cookie) |
| GET    | /api/auth/me | Yes | Get current user info |
