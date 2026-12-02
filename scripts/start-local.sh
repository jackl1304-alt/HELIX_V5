#!/usr/bin/env bash
# Startet Postgres (wenn Docker da ist), migriert, seedet und öffnet die App.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

if [[ ! -d node_modules ]]; then
  echo "→ Abhängigkeiten installieren"
  npm install
fi

if [[ ! -f frontend/.env ]]; then
  cp .env.example frontend/.env
  echo "→ frontend/.env aus .env.example angelegt"
fi

if command -v docker >/dev/null 2>&1; then
  echo "→ Postgres via Docker Compose"
  if docker compose version >/dev/null 2>&1; then
    docker compose up -d
    COMPOSE=(docker compose)
  elif command -v docker-compose >/dev/null 2>&1; then
    docker-compose up -d
    COMPOSE=(docker-compose)
  else
    echo "Docker ist installiert, aber ohne Compose. Postgres muss unter DATABASE_URL erreichbar sein."
    COMPOSE=()
  fi

  if [[ ${#COMPOSE[@]} -gt 0 ]]; then
    echo "→ warte auf Postgres"
    ready=0
    for _ in $(seq 1 40); do
      if "${COMPOSE[@]}" exec -T postgres pg_isready -U helix -d helix >/dev/null 2>&1; then
        ready=1
        break
      fi
      sleep 1
    done
    if [[ "$ready" -ne 1 ]]; then
      echo "Postgres ist nicht bereit geworden. Logs: ${COMPOSE[*]} logs postgres"
      exit 1
    fi
  fi
else
  echo "→ Docker nicht gefunden. Erwarte PostgreSQL unter DATABASE_URL (siehe README)."
fi

npm run db:setup
npm run dev
