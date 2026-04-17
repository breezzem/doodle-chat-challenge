# Doodle Chat Frontend Challenge

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/doodle-chat.git
cd doodle-chat
```

### 2. Start the Backend API

The backend is provided as a Docker container. Start it first:

```bash
cd backend/frontend-challenge-chat-api
docker compose up -d
```

This will start the API server on `http://localhost:3000`.

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

### 4. Configure Environment

Create a `.env` file in the `frontend` directory:

```env
VITE_API_BASE_URL=http://localhost:3000
```

### 5. Start the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

## API Endpoints

The application uses the following API endpoints:

- `GET /api/v1/messages` - Fetch all messages (with optional pagination)
- `POST /api/v1/messages` - Send a new message

All requests require the Bearer token: `super-secret-doodle-token`

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
