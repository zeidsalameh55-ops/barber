
# Crown & Razor Barbershop Platform

A premium barbershop management system with customer booking and an admin dashboard. Built with React, Supabase, and Tailwind CSS.

## Features

- **Public**: Services, Gallery, Team Profiles.
- **Booking**: Real-time slot availability, conflict detection, email validation.
- **Admin**: Secure dashboard for managing Appointments, Staff, and Gallery.
- **Security**: Row Level Security (RLS) and Edge Functions for sensitive operations.

## Local Development

1. **Clone & Install**
   ```bash
   git clone <repo>
   cd crown-razor
   npm install
   ```

2. **Environment Setup**
   Copy `.env.example` to `.env.local`:
   ```bash
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```

3. **Run Client**
   ```bash
   npm start
   ```

## Deployment (Supabase)

1. **Database Setup**
   Run the contents of `supabase_setup.sql` in your Supabase SQL Editor. This sets up tables, indexes, and RLS policies.

2. **Edge Functions**
   Deploy the functions located in `supabase/functions`:
   ```bash
   supabase functions deploy book-appointment
   supabase functions deploy admin-auth --no-verify-jwt
   ```
   *Note: `admin-auth` typically doesn't require a JWT to call it, but `book-appointment` might depending on your flow.*

3. **Environment Variables (Production)**
   Set these in your Supabase Dashboard > Edge Functions > Secrets:
   - `ADMIN_PIN`: Your secure PIN.
   - `SUPABASE_URL`: Your project URL.
   - `SUPABASE_SERVICE_ROLE_KEY`: For backend admin operations.

## Testing

- **Unit Tests**: Run `npm test` to execute Vitest suites.
- **E2E**: We recommend Playwright for booking flow testing.

## License

MIT
