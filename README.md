# People Directory

A React technical interview demo application featuring mock phone-number authentication, protected routes, a searchable user directory, and user detail pages powered by the JSONPlaceholder public API.

## Features

- Mock phone-number authentication
- Protected application routes
- Authentication persistence with localStorage
- Public REST API integration
- Search by name, username, email, company, and city
- User detail pages
- Loading, error, retry, empty, and not-found states
- Responsive custom CSS
- Unit and component testing

## Demo Login

```text
+254712345678
```

Authentication is intentionally mocked for this interview exercise. It is not secure production authentication — there is no backend, no real user accounts, and no password.

## Technology

- React
- JavaScript
- Vite
- React Router
- Context API
- Native Fetch API
- Custom CSS
- Vitest
- React Testing Library
- ESLint

## Public API

This application uses [JSONPlaceholder](https://jsonplaceholder.typicode.com):

```text
GET /users
GET /users/:userId
```

## Getting Started

Prerequisites:

```text
Node.js
npm
```

```bash
git clone https://github.com/DevPatel1919/youbloomdemo.git
cd youbloomdemo
npm install
npm run dev
```

## Available Scripts

```bash
npm run dev        # Starts the Vite development server
npm run lint        # Runs ESLint across the project
npm test            # Runs the test suite once
npm run test:watch  # Runs the test suite in watch mode
npm run build        # Builds a production bundle
npm run preview      # Serves the production build locally
```

## Project Structure

```text
src/
├── components/   # Reusable presentational and route-guard components
├── context/      # Authentication context and provider
├── pages/        # Route-level pages (login, directory, detail)
├── services/     # Fetch-based API client
├── test/         # Shared test setup
└── utils/        # Small pure helper functions and constants
```

## Testing

Automated tests cover:

- Phone validation
- Login behavior
- Protected routing
- Logout
- API service behavior
- User-card rendering
- Directory loading, search, errors, retry, and clearing
- Detail loading, success, errors, retry, and not-found behavior

Run `npm test` to execute the full suite.

## Architecture Decisions

- Context API is used only for small authentication state, not for fetched data.
- Native Fetch avoids an unnecessary HTTP client dependency.
- Search is performed client-side because the API returns only 10 users.
- Detail pages fetch by route ID so direct URLs and refreshes work correctly.
- localStorage persistence is intentionally limited to the mock authentication flag.

## Limitations

- Authentication is mock-only and not suitable for production use.
- JSONPlaceholder provides static sample data, not real user accounts.
- No backend or database is included; this is outside the scope of this exercise.
