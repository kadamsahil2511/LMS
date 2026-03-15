# Backend Dockerfile
FROM node:18-slim

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

# Expose the port
EXPOSE 5000

# Start command with runtime secret check
CMD ["node", "server.js"]
