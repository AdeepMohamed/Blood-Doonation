# 🩸 BloodConnect — Blood Donation Management System

> A full-stack web application to bridge the gap between blood donors and recipients, enabling fast and reliable blood request management.

**Live Repository:** [https://github.com/AdeepMohamed/Blood-Doonation](https://github.com/AdeepMohamed/Blood-Doonation)

---

## 📋 Table of Contents

1. [Project Overview](#-project-overview)
2. [Features](#-features)
3. [Technology Stack](#-technology-stack)
4. [System Architecture](#-system-architecture)
5. [Database Schema](#-database-schema)
6. [API Reference](#-api-reference)
7. [Pages & User Flow](#-pages--user-flow)
8. [Project Structure](#-project-structure)
9. [Getting Started](#-getting-started)
10. [Environment Variables](#-environment-variables)
11. [Deployment](#-deployment)

---

## 🌐 Project Overview

**BloodConnect** is a Blood Donation Management System built using **Next.js 16**, **Supabase** (PostgreSQL), and **Vanilla CSS**. It provides a centralized platform for:

- Citizens to **register as blood donors**
- Hospitals/patients to **search for available donors** by blood group
- Patients to **submit blood requests** directly to administrators
- Administrators to **review, approve, or reject** blood requests via a dashboard

This system addresses the critical real-world problem of blood shortages by maintaining a live registry of willing donors and streamlining the formal request pipeline.

---

## ✨ Features

### 👤 Donor Registration
- Collect donor information: Full Name, Age, Blood Group, Phone Number, City/Location
- Validates age range (18–65 years) and all required fields
- Data is stored securely in Supabase PostgreSQL
- Instant success/error feedback to the user upon submission

### 🔍 Donor Search
- Displays all registered donors by default on page load
- Filter donors by specific blood group (A+, A−, B+, B−, AB+, AB−, O+, O−)
- Shows donor name, age, location, blood group badge, and a direct clickable phone number link
- Real-time loading spinner while fetching data
- Handles empty states gracefully

### 🏥 Blood Request Submission
- Patients or hospitals can submit urgent blood requests
- Required fields: Patient Name, Blood Group, Units Required, Hospital Name, Contact Number
- All requests are stored with a default status of **Pending**
- Success/error notifications on submission

### 🛡️ Admin Dashboard
- Protected admin interface at `/admin`
- **Statistics Panel** showing:
  - Total registered donors
  - Count of Pending requests
  - Count of Approved requests
- Full table of all blood requests with patient details
- **Approve / Reject** action buttons for each Pending request
- **Reset** button to revert a processed request back to Pending
- Real-time optimistic UI update without page reload
- Color-coded status badges: 🟡 Pending | 🟢 Approved | ⚫ Rejected

### 🎨 UI/UX Design
- Consistent red-and-white theme across all pages
- Responsive layout using CSS Grid and Flexbox
- Smooth hover transitions on cards and buttons
- Loading spinners and animated states for better UX
- Semantic HTML with proper form labels and accessibility attributes

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Framework** | Next.js 16.2 (App Router) | Full-stack React framework with SSR and API routes |
| **Language** | TypeScript | Type-safe development |
| **Database** | Supabase (PostgreSQL) | Cloud-hosted relational database with REST API |
| **ORM/Client** | `@supabase/supabase-js` | JavaScript client library for Supabase |
| **Styling** | Vanilla CSS | Custom design system with CSS variables |
| **Bundler** | Turbopack | Ultra-fast Next.js development bundler |
| **Hosting (Code)** | GitHub | Version control and source repository |

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                      Client Browser                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌────────┐  │
│  │  Home    │  │ Register │  │  Search  │  │Request │  │
│  │  Page    │  │  Donor   │  │  Donors  │  │ Blood  │  │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └───┬────┘  │
│       │              │              │              │      │
└───────┼──────────────┼──────────────┼──────────────┼─────┘
        │              │              │              │
        ▼              ▼              ▼              ▼
┌─────────────────────────────────────────────────────────┐
│               Next.js API Routes (Server-Side)           │
│  ┌──────────────────────┐  ┌──────────────────────────┐ │
│  │   /api/donors        │  │   /api/requests          │ │
│  │   GET  → list donors │  │   GET  → list requests   │ │
│  │   POST → add donor   │  │   POST → add request     │ │
│  └──────────┬───────────┘  └────────┬─────────────────┘ │
│             │                        │                   │
│             │    /api/requests/[id]  │                   │
│             │    PATCH → update status                   │
└─────────────┼────────────────────────┼───────────────────┘
              │                        │
              ▼                        ▼
┌─────────────────────────────────────────────────────────┐
│                   Supabase (PostgreSQL)                  │
│   ┌──────────────────┐    ┌──────────────────────────┐  │
│   │   donors table   │    │  blood_requests table    │  │
│   └──────────────────┘    └──────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

---

## 🗄️ Database Schema

The database consists of two tables hosted on Supabase (PostgreSQL):

### Table: `donors`

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PRIMARY KEY, auto-generated | Unique donor identifier |
| `name` | TEXT | NOT NULL | Full name of the donor |
| `age` | INTEGER | NOT NULL | Age of the donor (18–65) |
| `blood_group` | TEXT | NOT NULL | Blood group (e.g., A+, O−) |
| `phone_number` | TEXT | NOT NULL | Contact phone number |
| `location` | TEXT | NOT NULL | City or area of the donor |
| `created_at` | TIMESTAMPTZ | DEFAULT NOW() | Registration timestamp |

### Table: `blood_requests`

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PRIMARY KEY, auto-generated | Unique request identifier |
| `patient_name` | TEXT | NOT NULL | Name of the patient |
| `blood_group` | TEXT | NOT NULL | Blood group required |
| `units_required` | INTEGER | NOT NULL | Number of blood units needed |
| `hospital_name` | TEXT | NOT NULL | Hospital name and address |
| `contact_number` | TEXT | NOT NULL | Emergency contact number |
| `status` | TEXT | CHECK (Pending/Approved/Rejected) | Request lifecycle status |
| `created_at` | TIMESTAMPTZ | DEFAULT NOW() | Submission timestamp |

**SQL Setup Script:** [`supabase_schema.sql`](./supabase_schema.sql)

---

## 📡 API Reference

All API routes follow RESTful conventions and return JSON responses.

### Donors API — `/api/donors`

#### `GET /api/donors`
Fetch all registered donors. Optionally filter by blood group.

**Query Parameters:**
| Param | Type | Required | Example |
|---|---|---|---|
| `bloodGroup` | string | No | `?bloodGroup=A%2B` |

**Success Response `200`:**
```json
{
  "donors": [
    {
      "id": "uuid-here",
      "name": "John Doe",
      "age": 28,
      "blood_group": "A+",
      "phone_number": "+1234567890",
      "location": "New York, NY",
      "created_at": "2026-03-24T10:00:00Z"
    }
  ]
}
```

#### `POST /api/donors`
Register a new blood donor.

**Request Body:**
```json
{
  "name": "John Doe",
  "age": 28,
  "blood_group": "A+",
  "phone_number": "+1234567890",
  "location": "New York, NY"
}
```

**Success Response `201`:**
```json
{
  "donor": { ...donorObject }
}
```

---

### Blood Requests API — `/api/requests`

#### `GET /api/requests`
Fetch all blood requests (used by Admin Dashboard).

**Success Response `200`:**
```json
{
  "requests": [
    {
      "id": "uuid-here",
      "patient_name": "Jane Doe",
      "blood_group": "O+",
      "units_required": 2,
      "hospital_name": "City General Hospital",
      "contact_number": "+0987654321",
      "status": "Pending",
      "created_at": "2026-03-24T12:00:00Z"
    }
  ]
}
```

#### `POST /api/requests`
Submit a new blood request.

**Request Body:**
```json
{
  "patient_name": "Jane Doe",
  "blood_group": "O+",
  "units_required": 2,
  "hospital_name": "City General Hospital",
  "contact_number": "+0987654321"
}
```

**Success Response `201`:**
```json
{
  "request": { ...requestObject }
}
```

---

### Request Status API — `/api/requests/[id]`

#### `PATCH /api/requests/[id]`
Update the status of a blood request. Used by the Admin Dashboard.

**Request Body:**
```json
{
  "status": "Approved"
}
```
> Allowed values: `"Pending"`, `"Approved"`, `"Rejected"`

**Success Response `200`:**
```json
{
  "request": { ...updatedRequestObject }
}
```

---

## 📄 Pages & User Flow

### `/` — Home Page
The landing page introduces BloodConnect with three action cards:
- **Register Donor** → navigates to `/register`
- **Find Donors** → navigates to `/search`
- **Request Blood** → navigates to `/request`

### `/register` — Donor Registration
A form to onboard new blood donors. On submit, data is sent via `POST /api/donors` to Supabase. Success and error states are displayed inline.

### `/search` — Find Donors
Displays all donors fetched from `GET /api/donors` on page load. A dropdown filter allows narrowing results by blood group. Each donor card shows their details and a clickable phone number.

### `/request` — Request Blood
An urgent request form for patients or hospitals. On submit, data is sent via `POST /api/requests`. The request is stored with `status: "Pending"`.

### `/admin` — Admin Dashboard
The management interface for administrators:
- Shows live stats (Total Donors, Pending Requests, Approved Requests)
- Displays all blood requests in a table
- Allows Approve / Reject / Reset actions with real-time UI updates

---

## 📁 Project Structure

```
Blood/
├── public/                    # Static assets (SVG icons)
├── src/
│   ├── app/
│   │   ├── page.tsx           # Home page (/)
│   │   ├── layout.tsx         # Root layout with Navbar
│   │   ├── globals.css        # Global CSS design system
│   │   ├── register/
│   │   │   └── page.tsx       # Donor registration page
│   │   ├── search/
│   │   │   └── page.tsx       # Donor search page
│   │   ├── request/
│   │   │   └── page.tsx       # Blood request submission page
│   │   ├── admin/
│   │   │   └── page.tsx       # Admin dashboard
│   │   └── api/
│   │       ├── donors/
│   │       │   └── route.ts   # GET + POST /api/donors
│   │       └── requests/
│   │           ├── route.ts   # GET + POST /api/requests
│   │           └── [id]/
│   │               └── route.ts  # PATCH /api/requests/:id
│   ├── components/
│   │   └── Navbar.tsx         # Navigation bar component
│   └── lib/
│       └── supabase.ts        # Supabase client initialization
├── supabase_schema.sql        # Database setup SQL script
├── .env.local                 # Environment variables (not committed)
├── next.config.ts             # Next.js configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Project dependencies & scripts
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher
- [Git](https://git-scm.com/)
- A free [Supabase](https://supabase.com/) account

### 1. Clone the Repository

```bash
git clone https://github.com/AdeepMohamed/Blood-Doonation.git
cd Blood-Doonation
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com/)
2. Go to the **SQL Editor** in your Supabase dashboard
3. Copy and paste the contents of [`supabase_schema.sql`](./supabase_schema.sql) and run it
4. This creates the `donors` and `blood_requests` tables

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

> Find these values in your Supabase project under **Settings → API**.

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔐 Environment Variables

| Variable | Description | Where to find |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | Supabase → Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous public key | Supabase → Settings → API |

> ⚠️ **Never commit `.env.local` to version control.** It is listed in `.gitignore` by default.

---

## ☁️ Deployment

This project is best deployed on **Vercel** (the creators of Next.js).

### Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **New Project** and import `AdeepMohamed/Blood-Doonation`
3. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Click **Deploy**

> GitHub Pages is **not suitable** for this project because it requires a Node.js server to handle API routes.

---

## 👥 Author

**Adeep Mohamed**
- GitHub: [@AdeepMohamed](https://github.com/AdeepMohamed)
- Repository: [Blood-Doonation](https://github.com/AdeepMohamed/Blood-Doonation)

---

## 📜 License

This project is open-source and available under the [MIT License](https://opensource.org/licenses/MIT).

---

*Built with ❤️ to save lives — BloodConnect, 2026*
