Build a very small full-stack app in this folder. The ONLY feature is login and logout.

Stack (use the newest stable versions installed; do not pin versions from memory, let the CLI pick them):
- Backend: ASP.NET Core Web API on .NET 11, folder `api`, running on http://localhost:5180
- Database: PostgreSQL 18 with EF Core and the Npgsql provider
- Frontend: Angular 22 (standalone components, signals), folder `client`, running on http://localhost:4200

Behaviour:
- A login page (username, password). Wrong credentials show an error message.
- After a successful login, go to a home page (its content does not matter) with a Logout button.
- Logout returns to the login page. Opening the home page without being logged in redirects to the login page.

Requirements:
- Passwords stored hashed. Use cookie authentication or JWT, done properly; the API must reject anonymous requests to protected endpoints.
- Database connection: Host=localhost;Port=5433;Database=qwen_login;Username=postgres;Password=<your-password> (keep it in dotnet user-secrets).
- The API creates the database schema on startup (EF migration) and seeds one test user: admin, with the password from dotnet user-secrets (Seed:AdminPassword)
- Angular calls the API through a dev proxy (`/api`).
- Write a short README.md with the run commands.

Rules:
- Create the projects with `dotnet new` and `ng new client --defaults --skip-git`.
- Work only inside this folder.
- Do NOT start long-running servers (`dotnet run`, `ng serve`). Verify with `dotnet build` and `npm run build`, and fix every error before you finish.
