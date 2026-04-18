# FleetCopilots Customer Portal

Self-service portal for end customers to track shipments and download PODs.

## Features

- Public order tracking (no login required)
- Customer authentication and dashboard
- Order list with filtering
- Order detail view with timeline
- POD download
- Real-time delivery notifications

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
npm start
```

The portal will be available at http://localhost:3002

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api/v1
```

## Key Pages

- `/track/[orderNumber]` - Public tracking page
- `/login` - Customer authentication
- `/dashboard` - Customer dashboard
- `/orders` - Order list with filters
- `/orders/[id]` - Order detail view
- `/orders/[id]/pod` - POD download

## API Integration

The portal integrates with the FleetCopilots backend:

- `GET /api/v1/customer-portal/tracking/{orderNumber}` - Public tracking (no auth)
- `GET /api/v1/customer-portal/orders` - Get customer orders (auth required)
- `GET /api/v1/customer-portal/orders/{orderId}` - Order details (auth required)
- `GET /api/v1/customer-portal/orders/{orderId}/pod` - Download POD (auth required)

## Tech Stack

- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Axios for API calls
