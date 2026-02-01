# SABY Waiting List App

Standalone Next.js application for the SABY waiting list landing page, terms of service, and privacy policy.

## Features

- Waiting list landing page with signup functionality
- Terms of Service page
- Privacy Policy page
- API integration with backend waitlist endpoint

## Setup

### Prerequisites

- Node.js >= 18
- npm or pnpm

### Installation

1. Install dependencies:
```bash
npm install
# or
pnpm install
```

2. Create `.env.local` file:
```bash
cp .env.example .env.local
```

3. Update environment variables in `.env.local`:
```
NEXT_PUBLIC_SERVER_URL_BASE=http://localhost:4000
NEXT_PUBLIC_API_URL=http://localhost:4000
```

### Development

Start the development server on port 3001:
```bash
npm run dev
```

The app will be available at `http://localhost:3001`

### Build

Build for production:
```bash
npm run build
```

### Start Production Server

Start the production server:
```bash
npm start
```

## Port Configuration

The app runs on port **3001** by default to avoid conflicts with other services. You can change this in `package.json`:

```json
"dev": "next dev -p 3001"
"start": "next start -p 3001"
```

## Project Structure

```
waiting-list-app/
├── src/
│   ├── app/
│   │   ├── waiting-list/      # Main waiting list page
│   │   ├── terms-of-service/  # Terms of service page
│   │   ├── privacy-policy/    # Privacy policy page
│   │   ├── api/
│   │   │   └── waitlist/      # Waitlist API route
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Root page (redirects to /waiting-list)
│   │   └── globals.css        # Global styles
│   └── components/
│       └── waiting-list/      # All waiting list components
├── public/                    # Static assets
├── package.json
├── next.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

## Environment Variables

- `NEXT_PUBLIC_SERVER_URL_BASE` - Backend server base URL
- `NEXT_PUBLIC_API_URL` - Backend API URL

## API Integration

The app connects to the backend waitlist API at `/v1/waitlist`. Make sure the backend is running and accessible at the configured URL.

## Deployment

The app is configured for standalone output, making it suitable for Docker deployment. See `next.config.mjs` for configuration details.

## License

Private - SABY
