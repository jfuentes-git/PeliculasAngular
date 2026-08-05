# Películas - Aplicación Angular y API

## Descripción

Conjunto de proyectos para gestionar películas compuesto por:

- PeliculasAngular: Cliente web desarrollado con Angular 20.
- PeliculasApi: Backend API REST para gestionar películas / cines / actores / generos .

Ambos proyectos están preparados para ejecutarse en local y mediante contenedores Docker.

---

# Requisitos Previos

## Frontend (PeliculasAngular)

- Node: 22.23.1
- Package Manager: npm 10.9.8
- Angular CLI: 20.3.11
- Angular: 20.3.16

## Backend (PeliculasApi)

- .NET SDK 9 
- SQL Server 
- Docker Desktop y Docker Compose (para ejecutar con contenedores)
- Git

---

# Estructura de la carpeta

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
└── docker-compose.yml (opcional, en la raíz para orquestar ambos)
```

---

# Ejecución Local

## Frontend (PeliculasAngular)

1. Abrir una terminal en la carpeta PeliculasAngular
2. Instalar dependencias:

```bash
npm install
```

3. Ejecutar en modo desarrollo:

```bash
npx ng serve --open
```

La aplicación por defecto se expone en http://localhost:4200

## Backend (PeliculasApi)

Restaurar dependencias y ejecutar:

1. Abrir una terminal en la carpeta raíz del backend, donde se encuentra el archivo `.sln`:

```bash
cd PeliculasApi

```
2.- Restaurar las dependencias de todos los proyectos:
	
```bash
dotnet restore
```

3.- Ejecutar la API:

```bash
cd PeliculasApi
dotnet run --launch-profile https
```

La API expone Swagger en https://localhost:7253/swagger/index.html (puerto según configuración en launchSettings.json).

## Pruebas Unitarias (PeliculasApiPruebas)

1.- Ejecución de Pruebas Unitarias Locales en el proyecto PeliculasAPIPruebas:
	
```bash
cd..
cd PeliculasAPIPruebas
dotnet test
```

---

# Variables de Entorno y Configuración FrontEnd y Backend

- Para la ejecución local
- Revisar archivos de configuración en cada proyecto (appsettings.json) y ajustar cadenas de conexión, puertos y claves.
- Propiedad: 'OrigenesPermitios' en appsettings.json se asigna la url: http://localhost:4200 para Agular.
- En environment/environment.ts (desarrollo) validar url de la Api: https://localhost:7253/api
---

# Ejecución con Docker

1. Desde la raíz "Desarrollando Aplicaciones en Angular19" (raíz de los proyectos, donde se encuentra docker-compose.yml) ejecutar:

```bash
docker compose up -d --build
```

2. Verificar contenedores:

```bash
docker ps
```

3. Ejecución de Pruebas Unitarias del proyecto PeliculasAPIPruebas.

```bash
docker compose run --rm tests
```

4. Logs:

```bash
docker logs <nombre-contenedor>
```

5. Detener contenedores:

```bash
docker compose down
```

---

# Tecnologías

## Backend (PeliculasApi)

- .NET 9 / ASP.NET Core Web API
- Entity Framework Core
- SQL Server
- ASP.NET Core Identity (gestión de usuarios y roles)
- JWT (JSON Web Tokens) para autenticación y autorización
- AutoMapper (mappeadores)
- FluentValidation (validaciones)
- Swagger / OpenAPI
- MSTest
- Azure Blob Storage (Servicio)

Notas de seguridad y autenticación:
- El backend emite tokens JWT firmados; revisar la clave en appsettings.json / variables de entorno.

## Frontend (PeliculasAngular)

- Angular 20
- Angular Material (componentes UI)
- HttpClient (servicios para consumir la API HTTP)
- ReactiveFormsModule / FormsModule (formularios reactivos)
- RouterModule (navegación)
- Interceptor HTTP para adjuntar el token JWT en las peticiones
- RxJS

Comportamiento del login/registro:
- El frontend utiliza un servicio con HttpClient para llamadas a la API de autenticación (login, registro, refresh token JWT).
- Al registrarse/crear sesión desde la interfaz Angular, si es el primer usuario registrado en la API se le asigna el rol "admin" automáticamente por el backend,
- los usuarios creados posteriormente recibirán el rol "user".
- El token JWT se almacena en localStorage/sessionStorage según la política del proyecto y se envía en el header Authorization: "Bearer <token>" mediante un interceptor.

---


# Autor

José Luis Fuentes Albarez
