# E Nadu News - Telugu News PWA

A production-ready installable Progressive Web App (PWA) for Telugu news. Crowdsourced reporters submit news; Super Admin moderates before publishing.

## Tech Stack

- **Frontend/Backend**: Next.js 14 (App Router)
- **Styling**: TailwindCSS
- **Database**: MongoDB Atlas
- **Auth**: NextAuth with Google OAuth
- **Payments**: Cashfree
- **Push**: Firebase Cloud Messaging
- **Hosting**: Vercel

## Setup

1. **Clone and install**
   ```bash
   npm install
   ```

2. **Configure environment**
   Copy `.env.example` to `.env.local` and fill in:
   - `MONGODB_URI` - MongoDB connection string
   - `NEXTAUTH_SECRET` - `openssl rand -base64 32`
   - `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` - from Google Cloud Console
   - `CASHFREE_APP_ID`, `CASHFREE_SECRET_KEY`, `CASHFREE_WEBHOOK_SECRET` - from Cashfree
   - Firebase vars for push notifications

3. **Create Super Admin**
   Sign in with Google once, then in MongoDB set:
   ```js
   db.users.updateOne(
     { email: "your@email.com" },
     { $set: { role: "superadmin" } }
   )
   ```

4. **Run**
   ```bash
   npm run dev
   ```

## Routes

- `/` - Public news feed
- `/news/[id]` - Full article
- `/become-reporter` - Reporter onboarding
- `/admin/dashboard` - Reporter dashboard
- `/superadmin` - Super Admin panel
- `/verify/[reporterId]` - Reporter ID verification

## Legal Pages

- `/privacy-policy`, `/terms-and-conditions`, `/cancellation-and-refund`, `/shipping-and-delivery`, `/contact`
