# Movies - Angular Application and API

## Description

Set of projects to manage movies, composed of:

- `PeliculasAngular`: Web client developed with Angular 20.
- `PeliculasApi`: Backend REST API to manage movies / cinemas / actors / genres.

Both projects are ready to run locally and via Docker containers.

---

# Prerequisites

## Frontend (PeliculasAngular)

- Node: 22.23.1
- Package Manager: npm 10.9.8
- Angular CLI: 20.3.11
- Angular: 20.3.16

## Backend (PeliculasApi)

- .NET SDK 9
- SQL Server
- Docker Desktop and Docker Compose (to run with containers)
- Git

---

# Folder Structure

```
Desarrollando Aplicaciones en Angular19
│
├── PeliculasAngular
│   ├── src/
│   ├── package.json
│   └── Dockerfile
│
├── PeliculasApi
│   ├──PeliculasApi
│   └──PeliculasApiPruebas
│   └──Dockerfile
└── docker-compose.yml (optional, at the root to orchestrate both)
```

---

# Local Execution

## Frontend (PeliculasAngular)

1. Open a terminal in the `PeliculasAngular` folder
2. Install dependencies:

```bash
npm install
```

3. Run in development mode:

```bash
npx ng serve --open
```

By default, the application is exposed at http://localhost:4200

## Backend (PeliculasApi)

Restore dependencies and run:

1. Open a terminal in the backend root folder, where the `.sln` file is located:

```bash
cd PeliculasApi

```
2. Restore dependencies for all projects:

```bash
dotnet restore
```

3. Run the API:

```bash
cd PeliculasApi
dotnet run --launch-profile https
```

The API exposes Swagger at https://localhost:7253/swagger/index.html (port according to configuration in `launchSettings.json`).

## Unit Tests (PeliculasApiPruebas)

1. Run local unit tests in the `PeliculasAPIPruebas` project:

```bash
cd..
cd PeliculasAPIPruebas
dotnet test
```

---

# Environment Variables and Frontend & Backend Configuration

- For local execution:
- Check the configuration files in each project (`appsettings.json`) and adjust connection strings, ports, and keys.
- Property: `'OrigenesPermitios'` in `appsettings.json` is assigned the URL: http://localhost:4200 for Angular.
- In `environment/environment.ts` (development), validate the API URL: https://localhost:7253/api

---

# Running with Docker

1. From the root `"Desarrollando Aplicaciones en Angular19"` (root of the projects, where `docker-compose.yml` is located), run:

```bash
docker compose up -d --build
```

2. Verify containers:

```bash
docker ps
```

3. Run unit tests for the `PeliculasAPIPruebas` project:

```bash
docker compose run --rm tests
```

4. Logs:

```bash
docker logs <container-name>
```

5. Stop containers:

```bash
docker compose down
```

---

# Technologies

## Backend (PeliculasApi)

- .NET 9 / ASP.NET Core Web API
- Entity Framework Core
- SQL Server
- ASP.NET Core Identity (user and role management)
- JWT (JSON Web Tokens) for authentication and authorization
- AutoMapper (mappers)
- FluentValidation (validations)
- Swagger / OpenAPI
- MSTest
- Azure Blob Storage (Service)

Security and authentication notes:
- The backend issues signed JWT tokens; check the key in `appsettings.json` / environment variables.

## Frontend (PeliculasAngular)

- Angular 20
- Angular Material (UI components)
- HttpClient (services to consume the HTTP API)
- ReactiveFormsModule / FormsModule (reactive forms)
- RouterModule (navigation)
- HTTP Interceptor to attach the JWT token to requests
- RxJS

Login/registration behavior:
- The frontend uses a service with `HttpClient` for calls to the authentication API (login, register, JWT refresh token).
- When registering/creating an account from the Angular interface, if it is the first user registered in the API, the backend automatically assigns the `"admin"` role;
- Users created subsequently will receive the `"user"` role.
- The JWT token is stored in `localStorage`/`sessionStorage` according to the project policy and is sent in the `Authorization: "Bearer <token>"` header via an interceptor.

---

# Author

José Luis Fuentes Albarez
