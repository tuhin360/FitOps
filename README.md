# FitOps — Full-Stack Gym Management App

A production-grade gym management platform with Next.js 14 frontend and Express.js backend.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (or local MongoDB)
- Mailtrap account (for email notifications)

---

### 1. Clone & Setup

```bash
# Server
cd server
cp .env.example .env
# Fill in your MongoDB URI, JWT secret, SMTP credentials
npm install
```

```bash
# Client
cd client
cp .env.local.example .env.local
npm install
```

---

### 2. Seed the Database

After setting your `MONGODB_URI` in `server/.env`:

```bash
cd server
npm run seed
```

This creates:
- **Admin:** admin@fitops.com / Admin@123456
- **User:** john@example.com / User@123456
- 4 Membership Plans, 4 Trainers, 8 Classes

---

### 3. Run Locally

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
# Runs on http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd client
npm run dev
# Runs on http://localhost:3000
```

---

## 📁 Project Structure

```
FitOps/
├── client/                    # Next.js 14 App Router
│   ├── app/
│   │   ├── page.tsx           # Home
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   ├── plans/page.tsx
│   │   ├── classes/page.tsx
│   │   ├── dashboard/page.tsx
│   │   └── admin/             # Admin panel (layout + pages)
│   ├── components/
│   │   ├── layout/Navbar.tsx
│   │   ├── cards/PlanCard.tsx
│   │   ├── cards/ClassCard.tsx
│   │   └── dashboard/StatWidget.tsx
│   ├── context/AuthContext.tsx
│   ├── hooks/useApi.ts
│   ├── lib/api.ts
│   ├── middleware.ts
│   └── types/index.ts
│
└── server/                    # Express MVC Backend
    ├── src/
    │   ├── models/            # Mongoose models (6)
    │   ├── controllers/       # Business logic (6)
    │   ├── routes/            # API routes (6)
    │   ├── middleware/        # Auth, admin, validate, error
    │   ├── services/          # Email service
    │   ├── utils/             # JWT, password, ApiError
    │   ├── config/db.ts
    │   └── app.ts
    └── scripts/seed.ts
```

---

## 🔌 API Reference

### Auth
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Public | Register new user |
| POST | `/api/auth/login` | Public | Login, returns JWT |
| POST | `/api/auth/logout` | Public | Clear cookie |
| GET | `/api/auth/me` | Auth | Get current user |

### Plans
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/plans` | Public | All active plans |
| GET | `/api/plans/admin` | Admin | All plans (incl. inactive) |
| POST | `/api/plans` | Admin | Create plan |
| PUT | `/api/plans/:id` | Admin | Update plan |
| DELETE | `/api/plans/:id` | Admin | Delete plan |

### Subscriptions
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/subscriptions` | Auth | Subscribe to plan |
| GET | `/api/subscriptions/me` | Auth | Get active subscription |

### Classes
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/classes` | Public | All classes |
| POST | `/api/classes` | Admin | Create class |
| PUT | `/api/classes/:id` | Admin | Update class |
| DELETE | `/api/classes/:id` | Admin | Delete class |

### Bookings
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/bookings` | Auth | Book a class |
| GET | `/api/bookings/me` | Auth | My bookings |
| PATCH | `/api/bookings/:id/cancel` | Auth | Cancel booking |

### Trainers
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/trainers` | Public | All trainers |
| POST | `/api/trainers` | Admin | Add trainer |
| PUT | `/api/trainers/:id` | Admin | Update trainer |
| DELETE | `/api/trainers/:id` | Admin | Delete trainer |

### Admin
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/admin/analytics` | Admin | Dashboard stats |
| GET | `/api/admin/users` | Admin | All users |
| GET | `/api/admin/bookings` | Admin | All bookings |
| GET | `/api/admin/subscriptions` | Admin | All subscriptions |

---

## 🌍 Deployment

### Frontend → Vercel
1. Push `client/` folder to GitHub
2. Import to Vercel
3. Set `NEXT_PUBLIC_API_URL` to your Render backend URL

### Backend → Render
1. Push `server/` folder to GitHub
2. Create Web Service on Render
3. Build: `npm install && npm run build`
4. Start: `npm start`
5. Set all `.env` variables in Render dashboard

---

## 🔐 Security
- Passwords hashed with bcrypt (12 rounds)
- JWT stored in httpOnly cookies + Authorization header
- Zod validation on all endpoints
- RBAC middleware for admin routes
- Atomic MongoDB transactions for bookings (prevents race conditions)
- Composite unique index prevents duplicate bookings

---

## ✉️ Email Notifications
Triggered automatically on:
- New subscription → subscription confirmation email
- Class booking → booking confirmation email

Configure Mailtrap SMTP credentials in `server/.env` for development.
For production, swap with SendGrid, Resend, or AWS SES.
