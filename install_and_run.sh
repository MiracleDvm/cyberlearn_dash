#!/usr/bin/env bash
set -e

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
MODE="$1"

echo "CyberLearn quick installer/runner"
if [ "$MODE" = "docker" ] || command -v docker >/dev/null 2>&1; then
  echo "Using Docker Compose to build and run services..."
  docker-compose up --build
  exit 0
fi

echo "Docker not detected. Attempting local setup (Linux/macOS)."
cd "$ROOT_DIR"

# Backend setup
echo "Setting up backend virtualenv..."
python3 -m venv .venv || python -m venv .venv
source .venv/bin/activate
pip install --upgrade pip
pip install -r backend/requirements.txt

export DATABASE_URL=postgresql://cyber:cyberpass@localhost:5432/cyberlearn || true

echo "Applying migrations and creating superuser (interactive)..."
cd backend
python manage.py migrate
echo "You can create a superuser now (optional): python manage.py createsuperuser"
# Start backend
(cd backend && gunicorn app.wsgi:application --bind 0.0.0.0:8000) &
BACKEND_PID=$!

# Frontend setup
echo "Setting up frontend..."
cd "$ROOT_DIR/frontend"
if [ -f package-lock.json ]; then
  npm ci
else
  npm install
fi

npm run dev &
FRONTEND_PID=$!

echo "Backend PID: $BACKEND_PID, Frontend PID: $FRONTEND_PID"
echo "Open http://localhost:3000 to view the frontend. Press Ctrl+C to stop."

wait


# Post-setup: apply migrations and load fixtures
echo "Applying migrations..."
cd backend
python manage.py migrate
if [ -f backend/fixtures/questions.json ] || [ -f fixtures/questions.json ]; then
  echo "Loading questions fixtures..."
  python manage.py loaddata fixtures/questions.json || python manage.py loaddata questions.json || true
fi
# create users using management command (uses ADMIN_PASS and TEST_PASS env vars)
python manage.py create_default_users
cd ..

# Run migrations and load fixtures
docker-compose exec backend python manage.py migrate
docker-compose exec backend python manage.py loaddata fixtures/questions.json fixtures/users.json
