# Todo List Setup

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
npm install
```

Create the local environment file from the example:

```bash
copy .env.example .env
```

Make sure `.env` contains the local database URL:

```env
DATABASE_URL="file:./prisma/dev.db"
```

Generate Prisma Client:

```bash
npx prisma generate
```

Run database migrations:

```bash
npx prisma migrate dev
```

Start the backend:

```bash
npm run start:dev
```

Backend:

```text
http://localhost:3000
```

GraphQL:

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
npm install
```

Start the frontend:

```bash
npm run dev
```

Frontend:

```text
http://localhost:3001
```

## Notes

- Start the backend before using the frontend.
- The frontend calls `http://localhost:3000/graphql`.
- If PowerShell blocks `npm` commands, prefix them with `cmd /c`, for example `cmd /c npm install`.
