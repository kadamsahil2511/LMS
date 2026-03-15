#!/bin/bash

# Ensure Infisical is logged in
# infisical login

echo "🚀 Starting School Management System..."

# Start Backend with Infisical
echo "📦 Starting Backend..."
(cd backend && infisical run -- npm run dev) &

# Start Frontend with Infisical
echo "💻 Starting Frontend..."
(cd frontend && infisical run -- npm run dev) &

echo "✅ Local services are starting. Check the logs above."
wait
