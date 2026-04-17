# Doodle Chat Frontend

Simple responsive chat client built with React + TypeScript for the frontend challenge.

## Features

- Fetches messages from `GET /api/v1/messages`
- Sends messages with `POST /api/v1/messages`
- Uses Bearer token authentication from environment variables
- Responsive layout for desktop and mobile
- Accessible form labels and semantic message log

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create/update `.env`:

```env
VITE_API_URL=http://localhost:3000/api/v1
VITE_CHAT_TOKEN=super-secret-doodle-token
```

3. Start the dev server:

```bash
npm run dev
```

## Scripts

- `npm run dev` - Run Vite dev server
- `npm run lint` - Run ESLint
- `npm run build` - Type-check and production build

## Notes

- The UI refreshes messages every 5 seconds to keep chat history updated.
- If your backend returns a slightly different message envelope, the app handles both array and common object wrapper formats (`messages` / `data`).
