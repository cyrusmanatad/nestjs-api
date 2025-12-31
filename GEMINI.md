# Project Overview

This is a NestJS project, a framework for building efficient and scalable server-side applications in Node.js. It uses TypeScript and follows a modular architecture.

The project appears to be a backend service with the following features:
- **Authentication:** It includes authentication using JWT and Passport.
- **User Management:** It has a module for user management.
- **Items:** It has a module for managing items.

The project uses TypeORM with a MySQL database for data persistence.

## Building and Running

### Prerequisites
- Node.js
- npm

### Installation
```bash
npm install
```

### Running the application
- **Development mode:** `npm run start:dev`
- **Production mode:** `npm run start:prod`

### Testing
- **Unit tests:** `npm run test`
- **End-to-end tests:** `npm run test:e2e`

## Development Conventions

### Linting and Formatting
The project uses ESLint for linting and Prettier for code formatting.
- **Lint:** `npm run lint`
- **Format:** `npm run format`

### Architecture
The project follows the modular architecture of NestJS. Each feature is organized into its own module (e.g., `UsersModule`, `AuthModule`, `ItemsModule`).

### Database
The project uses TypeORM for object-relational mapping. The database connection is configured in `src/app.module.ts`. The `synchronize: true` option is enabled, which automatically updates the database schema. This is suitable for development but should be disabled in production.

### Authentication
The `AuthModule` seems to handle authentication. It uses JWT and Passport for securing endpoints.

### User Management
The `UsersModule` is responsible for user-related operations. It uses TypeORM to interact with the `users` table in the database. There is also a `UserModule` which seems to be a duplicate or a placeholder. This should be investigated and cleaned up.
