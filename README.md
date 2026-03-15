# School Management System (SMS)

A modular, production-grade ERM system built with React, Node.js, and MongoDB.

## Tech Stack
- **Frontend**: React (Vite) + Vanilla CSS (Glassmorphism)
- **Backend**: Node.js + Express
- **Database**: MongoDB (Mongoose)
- **Auth**: Google OAuth 2.0
- **Secrets**: Infisical (Runtime Injection)
- **Deployment**: Docker Compose

## Local Setup

### 1. Prerequisites
- [Infisical CLI](https://infisical.com/docs/cli/overview) installed and logged in.
- Node.js (v18+) and npm.

### 2. Environment Variables
Ensure the following variables are set in your Infisical environment:
- `MONGO_URI`
- `GOOGLE_CLIENT_ID`
- `JWT_SECRET`
- `EMAIL_USER`
- `EMAIL_PASS`
- `VITE_GOOGLE_CLIENT_ID` (Same as GOOGLE_CLIENT_ID)

### 3. Start Development
Run the startup script:
```bash
./start-local.sh
```

## Production Deployment (Coolify)

1. Create a new service in **Coolify** from this GitHub repo.
2. Select **Docker Compose** as the build pack.
3. Add the environment variables listed above in the Coolify UI.
4. Set the domains:
   - Frontend: `https://lms.superuserz.com`
   - Backend: `https://api.lms.superuserz.com`

## Contributing
- **Clean Architecture**: Keep controllers, routes, and models separate.
- **Security**: Never commit `.env` files. Always use Infisical for secrets.
