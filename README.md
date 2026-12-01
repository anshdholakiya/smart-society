# Smart Society Management System

A full-stack society management application with a React/Vite frontend, an Express API, and PostgreSQL persistence through Sequelize.

## Features

- Resident accounts with role-based dashboards
- Maintenance bills and payment tracking
- Complaints, notices, facility bookings, and society information
- Profile and gallery image uploads through Cloudinary

## Technology

- Backend: Node.js, Express, Sequelize, PostgreSQL, JWT, bcrypt
- Frontend: React, Vite, React Router, Axios

## Requirements

- Node.js 20.19+ (or 22.12+) and npm
- PostgreSQL (local or hosted)

## Local setup

1. Install backend dependencies and configure PostgreSQL:

   ```bash
   cd backend
   npm install
   cp -n .env.example .env
   ```

   Set `DB_URL` to your PostgreSQL connection string and replace `JWT_SECRET` with a long random value. For local PostgreSQL, keep `DB_SSL=false`; hosted PostgreSQL commonly requires SSL.

2. Install frontend dependencies:

   ```bash
   cd ../frontend
   npm install
   cp -n .env.example .env
   ```

3. Start both servers from the project root:

   ```bash
   cd ..
   npm run dev
   ```

   The launcher configures the API and invite URLs, starts both servers, and uses `http://127.0.0.1:5174` for the frontend and `http://localhost:5001` for the API. Press Ctrl+C to stop both. The backend creates missing database tables without altering existing ones.

## Admin and resident accounts

There are no safe built-in demo passwords. Set account details in the ignored `backend/.env` file:

```dotenv
ADMIN_EMAIL=admin@example.test
ADMIN_PASSWORD=replace-with-a-unique-long-password
ADMIN_NAME=Society Admin

# Optional resident account; set both email and password or leave both blank.
RESIDENT_EMAIL=resident@example.test
RESIDENT_PASSWORD=replace-with-another-unique-long-password
RESIDENT_NAME=Demo Resident
```

Then seed any missing accounts:

```bash
cd backend
npm run seed:accounts
```

The command hashes passwords before storing them. It creates accounts only when the email is unused; it does not reset or reveal passwords for existing accounts. Existing passwords are one-way hashed and cannot be recovered—change them through a deliberate reset flow instead. Public registration always creates a resident, never an administrator.

Admins can also invite residents through the application. Invitation emails require `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, and `EMAIL_PASS`; set `FRONTEND_URL` to the address residents should use to accept the invite. Image uploads require the three `CLOUDINARY_*` variables. These integrations are optional; authentication and core database-backed features need only PostgreSQL and `JWT_SECRET`.

## Notes

- Keep real values in `backend/.env` and `frontend/.env`; never commit them.
- `backend/.env.example` and `frontend/.env.example` contain placeholders only.
- Schema sync creates missing tables but does not migrate changed columns. Use explicit database migrations for future schema changes.
- The frontend defaults to `http://localhost:5000/api`; set `VITE_API_URL` to override it.

## API groups

- `/api/users` — login, registration, invitations, and resident profiles
- `/api/bills` — maintenance bills
- `/api/complaints` — resident complaints
- `/api/notices` — society notices
- `/api/bookings` — facility bookings
- `/api/society` — society and facility information
- `/api/stats` — dashboard statistics

## License

ISC
