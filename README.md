# AI React Bookmark Manager

A URL bookmark manager built with ASP.NET Core, React and Entity Framework Core. Browse the most bookmarked URLs publicly, or create an account to manage your own links.

## Features

- View the five most bookmarked URLs and their counts on the home page.
- Sign up with a first name, last name, email and password.
- Sign in and sign out using cookie authentication.
- Add bookmarks with a title and HTTP or HTTPS URL.
- View, rename and delete your own bookmarks.
- Toggle password visibility on the sign-up and sign-in forms.

## Technology

- .NET 9 and ASP.NET Core
- Entity Framework Core 9 and SQL Server
- React 19, Vite and Bootstrap
- BCrypt.Net for password hashing

## Project structure

```text
AIReactBookmarkManager.Data/       EF Core context, entities, repositories and migrations
AIReactBookmarkManager.Web/        ASP.NET Core API and React host
  Controllers/                    Authentication and bookmark endpoints
  Models/                         API request and response models
  ClientApp/                      React application
    src/Pages/                    Route pages
    src/components/               Shared layout, authentication and UI components
    src/Styles/                   Application styles
AIReactBookmarkManager.sln        Visual Studio solution
```

## Getting started

### Prerequisites

- .NET 9 SDK
- Node.js and npm
- SQL Server or SQL Server Express accessible using the configured connection string

### Install dependencies

From the solution directory, run

```powershell
dotnet restore
cd AIReactBookmarkManager.Web/ClientApp
npm ci
cd ../..
```

### Set up the database

The backend reads the `ConStr` connection string from its configuration. Use the existing configuration in `AIReactBookmarkManager.Web` and ensure the SQL Server instance is available.

If needed, install the matching EF Core CLI tool and apply the migrations from the solution directory

```powershell
dotnet tool install --global dotnet-ef --version 9.0.14
dotnet ef database update --project AIReactBookmarkManager.Data --startup-project AIReactBookmarkManager.Web
```

If `dotnet-ef` is already installed, use a version compatible with EF Core 9.

### Run locally

Run the web project with its development launch profile

```powershell
dotnet run --project AIReactBookmarkManager.Web --launch-profile AIReactBookmarkManager.Web
```

The development host starts Vite automatically. Open [http://localhost:3000](http://localhost:3000) for the frontend. The checked-in launch profile and Vite API proxy currently use [http://localhost:5162](http://localhost:5162) for the backend.

You can also open the solution in Visual Studio and run the Web project with its development profile. Stop the backend to stop the Vite process it started.

## Authentication and ownership

Passwords are hashed with BCrypt on the backend. API responses use a user response model that excludes the password hash, and the entity's `PasswordHash` property is marked `[JsonIgnore]`.

The server issues an HTTP-only authentication cookie after sign-in. Bookmark creation, updates and deletion use the user ID from the authenticated identity. The React add-bookmark request contains only the title and URL.

## API endpoints

| Method | Path | Access |
| --- | --- | --- |
| POST | `/api/auth/signup` | Public |
| POST | `/api/auth/signin` | Public |
| GET | `/api/auth/me` | Signed in |
| POST | `/api/auth/logout` | Signs out the current session |
| GET | `/api/bookmarks/top` | Public |
| GET | `/api/bookmarks` | Signed in, own bookmarks |
| POST | `/api/bookmarks` | Signed in |
| PUT | `/api/bookmarks/{id}/title` | Signed in, owner only |
| DELETE | `/api/bookmarks/{id}` | Signed in, owner only |

## Build

```powershell
dotnet build AIReactBookmarkManager.sln
cd AIReactBookmarkManager.Web/ClientApp
npm run build
```
