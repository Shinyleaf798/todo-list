# Todo List Project

A full-stack Todo List project built with a NestJS GraphQL API and a basic Next.js frontend.

The backend follows a schema-first GraphQL approach and uses Prisma ORM with SQLite for local development. The frontend communicates with the backend through GraphQL queries and mutations.

## Features

### Backend

- NestJS module, resolver, and service structure
- GraphQL schema-first API
- Prisma ORM with SQLite
- Todo CRUD operations:
  - Create todo
  - Read all todos
  - Read one todo
  - Update todo
  - Delete todo
- Todo status tracking:
  - completed
  - urgent
  - createdAt
  - completedAt
- Tag support:
  - Create tag
  - Delete tag
  - Assign tag to todo
- Basic validation and not-found handling
- CORS enabled for frontend requests

### Frontend

- Next.js UI for managing todos
- Display todo cards
- Search todos by title
- Filter views:
  - All Task
  - In Progress
  - Task Complete
  - Urgent
- Add, edit, and delete todos
- Delete confirmation modal
- Add and delete tags
- Assign tags to todos
- Right-side add/edit task panel
- GraphQL integration with the NestJS backend

## Tech Stack

### Backend

- NestJS
- GraphQL
- Apollo Server
- Prisma ORM
- SQLite
- TypeScript

### Frontend

- Next.js
- React
- Tailwind CSS
- TypeScript

## Project Structure

```text
TodoList/
  README.md
  todo-list-api/
    prisma/
      schema.prisma
      migrations/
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
  todo-list-web/
    app/
      components/
      lib/
      globals.css
      layout.tsx
      page.tsx
      types.ts
```

## Requirements

- Node.js
- npm

## Backend Setup

Go to the backend folder:

```bash
cd todo-list-api
```

Install dependencies:

```bash
cmd /c npm install
```

Generate Prisma Client:

```bash
cmd /c npx prisma generate
```

Run database migrations:

```bash
cmd /c npx prisma migrate dev
```

Start the backend:

```bash
cmd /c npm run start:dev
```

The API runs at:

```text
http://localhost:3000
```

GraphQL endpoint:

```text
http://localhost:3000/graphql
```

## Frontend Setup

Open a second terminal and go to the frontend folder:

```bash
cd todo-list-web
```

Install dependencies:

```bash
cmd /c npm install
```

Start the frontend:

```bash
cmd /c npm run dev
```

The frontend runs at:

```text
http://localhost:3001
```

## Build

Build the backend:

```bash
cd todo-list-api
cmd /c npm run build
```

Build the frontend:

```bash
cd todo-list-web
cmd /c npm run build
```

## Environment

The backend uses SQLite locally. The database URL is configured through `DATABASE_URL`.

Example:

```env
DATABASE_URL="file:./prisma/dev.db"
```

## GraphQL Examples

Get todos and tags:

```graphql
query {
  tags {
    id
    name
  }
  todos {
    id
    title
    description
    completed
    urgent
    createdAt
    completedAt
    tag {
      id
      name
    }
  }
}
```

Create a todo:

```graphql
mutation {
  createTodo(
    input: {
      title: "Learn NestJS"
      description: "Build a GraphQL API with Prisma"
      urgent: true
      tagId: 1
    }
  ) {
    id
    title
    completed
    urgent
    tag {
      name
    }
  }
}
```

Update a todo:

```graphql
mutation {
  updateTodo(
    id: 1
    input: {
      title: "Updated todo"
      completed: true
    }
  ) {
    id
    title
    completed
    completedAt
  }
}
```

Delete a todo:

```graphql
mutation {
  deleteTodo(id: 1) {
    id
    title
  }
}
```

Create a tag:

```graphql
mutation {
  createTag(input: { name: "Work" }) {
    id
    name
  }
}
```

Delete a tag:

```graphql
mutation {
  deleteTag(id: 1) {
    id
    name
  }
}
```

## Notes

- Start the backend before using the frontend, because the frontend calls `http://localhost:3000/graphql`.
- The backend uses the schema-first GraphQL file at `todo-list-api/src/todo/todo.graphql`.
- The frontend GraphQL helper is located at `todo-list-web/app/lib/graphql.ts`.
- Run `cmd /c npx prisma generate` after changing `todo-list-api/prisma/schema.prisma`.
- PowerShell may block direct `npm` commands on some Windows machines, so the examples use `cmd /c`.
