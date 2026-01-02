# WebDev Agency API

Backend API for the WebDev Agency Company Profile website. Built with Express.js, DrizzleORM + PostgreSQL, and Better Auth.

## Tech Stack

- **Runtime**: Node.js (ES Modules)
- **Framework**: Express.js
- **Database**: PostgreSQL with DrizzleORM
- **Auth**: Better Auth
- **Language**: TypeScript

## Project Structure

```
src/
├── config/          # Database and auth configuration
├── db/
│   ├── schema/      # Drizzle table schemas
│   ├── migrations/  # Generated migrations
│   └── seed.ts      # Seed data
├── services/        # Business logic layer
├── routes/          # API route handlers
├── middleware/      # Auth and error middleware
└── index.ts         # Server entry point
```

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env` and update values:

```bash
cp .env.example .env
```

Update the `DATABASE_URL` to point to your PostgreSQL database.

### 3. Setup Database

```bash
# Generate migrations
npm run db:generate

# Push schema to database
npm run db:push

# Seed sample data
npm run db:seed
```

### 4. Run Development Server

```bash
npm run dev
```

Server will start at `http://localhost:3001`

## API Endpoints

### Public Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/team` | Get all team members |
| GET | `/api/projects` | Get all projects |
| GET | `/api/projects/categories` | Get project categories |
| GET | `/api/projects/industries` | Get industries |
| GET | `/api/blog` | Get all blog posts |
| GET | `/api/blog/featured` | Get featured post |
| GET | `/api/blog/categories` | Get blog categories |
| GET | `/api/services/packages` | Get pricing packages |
| GET | `/api/services/project-types` | Get quote project types |
| GET | `/api/services/features` | Get quote features |
| POST | `/api/quotes` | Submit quote request |
| GET | `/api/quotes/calculate` | Calculate quote price |
| GET | `/api/testimonials` | Get testimonials |
| GET | `/api/settings/stats` | Get company stats |
| GET | `/api/settings/general` | Get site settings |

### Admin Endpoints (Auth Required)

All admin endpoints require authentication. Use Better Auth's `/api/auth/*` endpoints to sign in.

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/admin/team` | Create team member |
| PUT | `/api/admin/team/:id` | Update team member |
| DELETE | `/api/admin/team/:id` | Delete team member |
| POST | `/api/admin/projects` | Create project |
| PUT | `/api/admin/projects/:id` | Update project |
| DELETE | `/api/admin/projects/:id` | Delete project |
| POST | `/api/admin/blog` | Create blog post |
| PUT | `/api/admin/blog/:id` | Update blog post |
| DELETE | `/api/admin/blog/:id` | Delete blog post |
| GET | `/api/admin/quotes` | Get all quotes |
| PUT | `/api/admin/quotes/:id/status` | Update quote status |

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Run production build |
| `npm run db:generate` | Generate migrations |
| `npm run db:push` | Push schema to database |
| `npm run db:studio` | Open Drizzle Studio |
| `npm run db:seed` | Seed database with sample data |

## License

Private - WebDev Agency
