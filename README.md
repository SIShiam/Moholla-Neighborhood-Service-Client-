# Mohollah (মহল্লা) — Social Development & Community Service Platform

A neighbourhood noticeboard for community service events in Dhaka. People post local drives such as winter clothes distribution, tree planting, and blood camps, and neighbours join them.

- **Live Application URL:** [https://moholla-client.vercel.app](https://moholla-client.vercel.app)
- **Live Backend API:** [https://moholla-server.vercel.app](https://moholla-server.vercel.app)

---

## Key Features

1. **Host a Drive (Create Event):** Post an event with a title, description, event type (Cleanup, Plantation, Donation, Food Distribution, Blood Drive, Education, Health Camp), photo URL (with automatic high-quality category image fallback), location, and future event date. Past dates are strictly rejected on both client and server.
2. **Upcoming Events Board:** Browse upcoming community drives dynamically loaded from MongoDB. Real-time search by title or neighbourhood and category filters. Events whose dates have passed automatically expire from the upcoming board.
3. **One-Click Event Joining & Tracking:** Volunteers can RSVP with one click, view participant quotas and progress bars, export event dates to Google Calendar, and track all joined drives on the dedicated Joined Events page.
4. **Manage Events with Ownership Protection:** Event creators can view all drives they host, update event details with a live edit modal, and safely delete events with confirmation dialogs. Ownership is enforced on every backend route.
5. **Robust Authentication & JWT Security:** Email/password registration and login with strict password validation (uppercase, lowercase, 6+ characters) plus Google OAuth via Better Auth. All private actions verify signed JWT tokens using JWKS.
6. **Dark & Light Mode Toggle:** Full-system theme customization switching between light and dark themes with persistent user preferences in `localStorage`.
7. **Loading Skeletons & Profile Management:** Custom shimmer skeletons prevent content jumps on initial loads. Users can view and update their display name and profile picture on `/profile`.
8. **Interactive Volunteer Prep Checklist:** Each event features a bespoke interactive volunteer checklist allowing attendees to track what to bring before heading to the drive.

---

## Tech Stack

- **Frontend:** Next.js 15 (App Router), React 19, Tailwind CSS, daisyUI, Lucide React, react-hot-toast
- **Authentication:** Better Auth (MongoDB adapter, JWT plugin, Google OAuth)
- **Backend:** Node.js, Express.js, MongoDB Native Driver, Jose (JWKS & JWT verification), CORS
- **Deployment:** Vercel (Frontend & Serverless Backend), MongoDB Atlas

---

## Run Locally

### 1. Clone the repository
```bash
git clone https://github.com/SIShiam/Moholla-Neighbourhood-Service-Client-.git
cd Moholla-Neighbourhood-Service-Client-
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```
Fill in your `MONGODB_URI`, `BETTER_AUTH_SECRET`, and `NEXT_PUBLIC_API_URL`.

### 3. Install & Start Development
```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.
