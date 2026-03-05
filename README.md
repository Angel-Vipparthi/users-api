# 🚀 Users API — Node.js + Supabase

A free public REST API for CRUD operations on Users.  
Fields: `name`, `email`, `gender`, `status`

---

## 📁 Project Structure

```
users-api/
├── src/
│   ├── index.js          ← Main entry point
│   ├── supabase.js       ← Supabase client
│   └── routes/
│       └── users.js      ← All CRUD routes
├── supabase_setup.sql    ← Run this in Supabase SQL Editor
├── .env.example          ← Copy to .env and fill values
├── package.json
└── README.md
```

---

## ⚙️ Setup Guide (Step by Step)

### Step 1 — Create Supabase Project
1. Go to https://supabase.com and sign up (free)
2. Click **"New Project"**
3. Give it a name like `users-api`, set a password, choose a region
4. Wait ~2 minutes for it to set up

### Step 2 — Create the Database Table
1. In your Supabase project, go to **SQL Editor**
2. Paste the contents of `supabase_setup.sql`
3. Click **Run**
4. You should see "Success" and 3 sample users created

### Step 3 — Get Your Supabase Keys
1. Go to **Project Settings → API**
2. Copy:
   - **Project URL** (looks like `https://xxxx.supabase.co`)
   - **anon public key** (long string starting with `eyJ...`)

### Step 4 — Setup the Project Locally
```bash
# Clone or download this project
cd users-api

# Install dependencies
npm install

# Create your .env file
cp .env.example .env

# Open .env and paste your Supabase URL and KEY
```

Your `.env` should look like:
```
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_KEY=eyJhbGciOiJIUzI1NiIs...
PORT=3000
```

### Step 5 — Run Locally
```bash
npm run dev
```
Open http://localhost:3000 — you should see the API info!

---

## 🌐 Deploy to Render (Free)

1. Push this project to **GitHub**
2. Go to https://render.com and sign up
3. Click **New → Web Service**
4. Connect your GitHub repo
5. Fill in:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
6. Add **Environment Variables:**
   - `SUPABASE_URL` = your Supabase URL
   - `SUPABASE_KEY` = your Supabase anon key
7. Click **Deploy** — Render gives you a free public URL!

---

## 📡 API Endpoints

| Method | Endpoint          | Description        |
|--------|-------------------|--------------------|
| GET    | /api/users        | Get all users      |
| GET    | /api/users/:id    | Get one user       |
| POST   | /api/users        | Create a user      |
| PUT    | /api/users/:id    | Full update        |
| PATCH  | /api/users/:id    | Partial update     |
| DELETE | /api/users/:id    | Delete a user      |

---

## 📝 Request & Response Examples

### Create User (POST /api/users)
**Request body:**
```json
{
  "name": "Ravi Kumar",
  "email": "ravi@example.com",
  "gender": "male",
  "status": "active"
}
```
**Response (201):**
```json
{
  "success": true,
  "user": {
    "id": "uuid-here",
    "name": "Ravi Kumar",
    "email": "ravi@example.com",
    "gender": "male",
    "status": "active",
    "created_at": "2026-03-05T10:00:00Z"
  }
}
```

### Get All Users (GET /api/users)
**Response (200):**
```json
{
  "success": true,
  "total": 3,
  "users": [ ... ]
}
```

---

## ✅ Field Rules

| Field  | Type   | Allowed Values            |
|--------|--------|---------------------------|
| name   | string | Any text                  |
| email  | string | Valid, unique email        |
| gender | string | `"male"` or `"female"`    |
| status | string | `"active"` or `"inactive"`|
