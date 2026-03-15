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

## Production Deployment (GitHub Actions + Coolify)

1. **GitHub Setup**:
   - Add `INFISICAL_CLIENT_ID` and `INFISICAL_CLIENT_SECRET` to Repo Secrets.
   - Add `COOLIFY_WEBHOOK` (from Coolify's "Deploy Webhook" section) to Repo Secrets.
2. **Coolify Setup**:
   - Create a new service in **Coolify** from this GitHub repo.
   - Select **Docker Compose** as the build pack.
   - In the `docker-compose.yml` on Coolify, you can replace `build: ./backend` with `image: ghcr.io/kadamsahil2511/lms/backend:latest` to use the pre-built images.
3. **Deployment**:
   - Every push to `main` will build images on GitHub, push them to GHCR, and tell Coolify to redeploy.

## Contributing
- **Clean Architecture**: Keep controllers, routes, and models separate.
- **Security**: Never commit `.env` files. Always use Infisical for secrets.
