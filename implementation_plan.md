# FitOps — Full-Stack Gym Management Web App

A production-level, full-stack gym management platform with an Express.js MVC backend and a Next.js (App Router) frontend.

---

## Overview

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router), TypeScript, Tailwind CSS, React Query, shadcn/ui |
| Backend | Express.js, TypeScript, MongoDB (Mongoose) |
| Auth | JWT (httpOnly cookies) |
| Validation | Zod (shared schemas across client/server) |
| Styling | Tailwind CSS + custom dark gym theme |

---

## Proposed Folder Structure

```
FitOps/
├── client/                          # Next.js frontend
│   ├── src/
│   │   ├── app/                     # App Router pages
│   │   │   ├── (auth)/              # Login / Register
│   │   │   ├── (user)/              # User dashboard, bookings
│   │   │   ├── (admin)/             # Admin dashboard, CRUD
│   │   │   ├── plans/               # Membership plans page
│   │   │   ├── classes/             # Classes browser
│   │   │   └── page.tsx             # Home
│   │   ├── components/
│   │   │   ├── ui/                  # Reusable UI primitives
│   │   │   ├── layout/              # Navbar, Footer, Sidebar
│   │   │   ├── cards/               # PlanCard, ClassCard, TrainerCard
│   │   │   ├── modals/              # BookingModal
│   │   │   └── dashboard/           # Widgets, Stats
│   │   ├── lib/
│   │   │   ├── api.ts               # Axios instance
│   │   │   ├── auth.ts              # Auth helpers
│   │   │   └── utils.ts
│   │   ├── hooks/                   # Custom React Query hooks
│   │   ├── types/                   # Shared TypeScript types
│   │   └── middleware.ts            # Next.js route protection
│   ├── .env.local.example
│   └── tailwind.config.ts
│
└── server/                          # Express.js backend
    ├── src/
    │   ├── models/                  # Mongoose models
    │   │   ├── User.ts
    │   │   ├── MembershipPlan.ts
    │   │   ├── Subscription.ts
    │   │   ├── Trainer.ts
    │   │   ├── Class.ts
    │   │   └── Booking.ts
    │   ├── controllers/
    │   │   ├── auth.controller.ts
    │   │   ├── plan.controller.ts
    │   │   ├── subscription.controller.ts
    │   │   ├── class.controller.ts
    │   │   ├── booking.controller.ts
    │   │   └── admin.controller.ts
    │   ├── routes/
    │   │   ├── auth.routes.ts
    │   │   ├── plan.routes.ts
    │   │   ├── subscription.routes.ts
    │   │   ├── class.routes.ts
    │   │   ├── booking.routes.ts
    │   │   └── admin.routes.ts
    │   ├── middleware/
    │   │   ├── auth.middleware.ts   # JWT verification
    │   │   ├── admin.middleware.ts  # Role check
    │   │   ├── validate.middleware.ts # Zod validation
    │   │   └── error.middleware.ts  # Global error handler
    │   ├── services/
    │   │   ├── auth.service.ts
    │   │   ├── subscription.service.ts
    │   │   └── booking.service.ts
    │   ├── utils/
    │   │   ├── jwt.ts
    │   │   ├── password.ts
    │   │   └── ApiError.ts
    │   ├── config/
    │   │   └── db.ts
    │   └── app.ts                   # Express app entry
    ├── .env.example
    └── tsconfig.json
```

---

## Backend Implementation Plan

### Models
- **User** — name, email, passwordHash, role (`user` | `admin`), createdAt
- **MembershipPlan** — name, price, durationDays, features[], isActive
- **Subscription** — userId, planId, startDate, endDate, status (`active` | `expired` | `cancelled`)
- **Trainer** — name, specialty, bio, imageUrl
- **Class** — name, trainerId, scheduleTime, capacity, currentBookings, description
- **Booking** — userId, classId, bookedAt, status

### API Routes

| Method | Endpoint | Role | Description |
|---|---|---|---|
| POST | /api/auth/register | Public | Register user |
| POST | /api/auth/login | Public | Login, return JWT |
| GET | /api/auth/me | Auth | Get current user |
| GET | /api/plans | Public | List all plans |
| POST | /api/plans | Admin | Create plan |
| PUT | /api/plans/:id | Admin | Update plan |
| DELETE | /api/plans/:id | Admin | Delete plan |
| POST | /api/subscriptions | Auth | Subscribe to plan |
| GET | /api/subscriptions/me | Auth | Get user subscription |
| GET | /api/classes | Public | List classes |
| POST | /api/classes | Admin | Create class |
| PUT | /api/classes/:id | Admin | Update class |
| DELETE | /api/classes/:id | Admin | Delete class |
| POST | /api/bookings | Auth | Book a class |
| GET | /api/bookings/me | Auth | User's bookings |
| GET | /api/admin/users | Admin | All users |
| GET | /api/admin/analytics | Admin | Stats |
| GET | /api/trainers | Public | List trainers |
| POST | /api/trainers | Admin | Create trainer |
| PUT | /api/trainers/:id | Admin | Update trainer |
| DELETE | /api/trainers/:id | Admin | Delete trainer |

### Business Logic
- Duplicate booking prevention via composite unique index on (userId, classId)
- Class capacity enforced at booking time (atomic update)
- Subscription endDate = startDate + plan.durationDays
- RBAC via middleware chain

### Security
- bcrypt for password hashing (salt rounds = 12)
- JWT in httpOnly cookies (no localStorage exposure)
- Zod schemas for all request bodies
- Global error handler with typed `ApiError` class
- CORS configured for frontend origin

---

## Frontend Implementation Plan

### Pages & Routes

| Route | Access | Description |
|---|---|---|
| `/` | Public | Hero, features, CTA |
| `/login` | Guest | Login form |
| `/register` | Guest | Registration form |
| `/plans` | Public | Membership plan cards |
| `/classes` | Public | Browse & book classes |
| `/dashboard` | Auth (User) | Subscription status, bookings |
| `/admin` | Admin | Overview analytics |
| `/admin/plans` | Admin | Plan CRUD |
| `/admin/classes` | Admin | Class CRUD |
| `/admin/trainers` | Admin | Trainer CRUD |
| `/admin/users` | Admin | User list |

### Key Components
- `Navbar` — responsive, shows role-based links
- `PlanCard` — features list, subscribe CTA
- `ClassCard` — trainer, capacity badge, book button
- `BookingModal` — confirms booking with loading state
- `DashboardStats` — animated counters for admin analytics
- `DataTable` — generic admin table with CRUD actions
- `Toast` — global toast notifications

### State & Data Fetching
- **React Query (TanStack Query)** for server state
- **Axios** with base URL + auth interceptor (attach cookie)
- **Context** (or Zustand) for client-side auth state
- Route protection via Next.js `middleware.ts` + JWT cookie check

---

## UI/UX Design

- **Dark gym theme**: Deep charcoal (#0a0a0f), neon accent (#e8ff3d / electric yellow-green), surface cards with glass effect
- **Typography**: Inter + Bebas Neue for headings
- **Animations**: Framer Motion for page transitions and modal open/close
- **Responsive**: Mobile-first, collapsible sidebar on admin

---

## Environment Variables

### Server `.env.example`
```
PORT=5000
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:3000
NODE_ENV=development
```

### Client `.env.local.example`
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

---

## Verification Plan

1. Run backend (`npm run dev` in `/server`) → verify all routes respond correctly
2. Run frontend (`npm run dev` in `/client`) → verify pages render
3. End-to-end flow: Register → Login → Browse Plans → Subscribe → Book Class → View Dashboard
4. Admin flow: Login as admin → CRUD Plans/Classes/Trainers → View Analytics

---

## Open Questions

> [!IMPORTANT]
> **Database Seeding**: Should I include a seed script that auto-creates an admin user + sample plans/classes/trainers so the app is immediately usable?

> [!IMPORTANT]
> **Stripe**: Should I implement the Stripe payment integration (optional feature)? It adds significant complexity. Confirm yes/no.

> [!NOTE]
> **Email Notifications**: Should I implement email (e.g., Nodemailer + Mailtrap) for booking confirmations? Confirm yes/no.

> [!NOTE]
> **Deployment Config**: Should I include `Dockerfile` + `docker-compose.yml` for local containerized development?
