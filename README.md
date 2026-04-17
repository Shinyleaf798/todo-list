# Todo List API

A simple Todo List backend built with NestJS, GraphQL schema-first, Prisma, and SQLite.

## Features

- NestJS module, resolver, and service structure
- GraphQL schema-first API
- Todo CRUD operations
- Prisma ORM with SQLite
- Basic input validation
- Basic not-found error handling
- CORS enabled for frontend requests

## Requirements

- Node.js
- npm

## Setup

Install dependencies:

```bash
cmd /c npm install
```

Create or update the Prisma client after installing dependencies, changing `prisma/schema.prisma`, or pulling schema changes:

```bash
cmd /c npx prisma generate
```

Run database migrations if needed:

```bash
cmd /c npx prisma migrate dev
```

## Run

Start the API in development mode:

```bash
cmd /c npm run start:dev
```

The API runs at:

```text
http://localhost:3000
```

GraphQL is available at:

```text
http://localhost:3000/graphql
```

## Build

```bash
cmd /c npm run build
```

## Environment

The SQLite database URL is stored in `.env`:

```env
DATABASE_URL="file:./prisma/dev.db"
```

## GraphQL Examples

Get all todos:

```graphql
query {
  todos {
    id
    title
    description
    completed
  }
}
```

Get one todo:

```graphql
query {
  todo(id: 1) {
    id
    title
    description
    completed
  }
}
```

Create a todo:

```graphql
mutation {
  createTodo(input: {
    title: "Learn NestJS"
    description: "GraphQL with Prisma"
  }) {
    id
    title
    description
    completed
  }
}
```

Update a todo:

```graphql
mutation {
  updateTodo(
    id: 1
    input: {
      title: "Updated title"
      completed: true
    }
  ) {
    id
    title
    description
    completed
  }
}
```

Delete a todo:

```graphql
mutation {
  deleteTodo(id: 1) {
    id
    title
    description
    completed
  }
}
```

## Project Structure

```text
src/
  app.module.ts
  main.ts
  prisma/
    prisma.service.ts
  todo/
    todo.graphql
    todo.module.ts
    todo.resolver.ts
    todo.service.ts
prisma/
  schema.prisma
  dev.db
```

## Notes

- Run `cmd /c npx prisma generate` after every Prisma schema change.
- The project uses `moduleFormat = "cjs"` in `schema.prisma` so the generated Prisma client works with the current NestJS build output.
- PowerShell may block direct `npm` commands on some Windows machines, so the examples use `cmd /c`.
