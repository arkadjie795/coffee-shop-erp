#!/bin/bash

# Warna untuk output terminal
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo "🔍 Memulai Verifikasi Deployment Infrastruktur Lokal..."
echo "--------------------------------------------------------"

# 1. Verifikasi Status Docker Compose
echo "[1/3] Mengecek status container Docker..."
if [ $(docker-compose -f infrastructure/docker/docker-compose.yml ps -q | wc -l) -gt 0 ]; then
  echo -e "${GREEN}✓ Docker containers sedang berjalan.${NC}"
else
  echo -e "${RED}✗ Docker containers tidak aktif atau tidak ditemukan.${NC}"
  echo -e "${RED}  Tips: Masuk ke folder infrastructure/docker lalu jalankan 'docker-compose up -d'${NC}"
  exit 1
fi

# 2. Verifikasi Koneksi Database PostgreSQL
echo "[2/3] Menguji koneksi & kesiapan PostgreSQL..."
docker-compose -f infrastructure/docker/docker-compose.yml exec -T postgres pg_isready -U erp_user -d coffee_erp > /dev/null 2>&1
if [ $? -eq 0 ]; then
  echo -e "${GREEN}✓ Database PostgreSQL siap menerima koneksi.${NC}"
else
  echo -e "${RED}✗ Database tidak merespon atau belum siap.${NC}"
  exit 1
fi

# 3. Verifikasi Health Check Endpoint NestJS
echo "[3/3] Memeriksa API Health Endpoint..."
HTTP_STATUS=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/api/inventory)

# Memperbolehkan status 200 (OK) atau 401 (Unauthorized tapi server hidup)
if [ "$HTTP_STATUS" -eq 200 ] || [ "$HTTP_STATUS" -eq 401 ]; then
  echo -e "${GREEN}✓ Backend Service sehat dan merespon (HTTP $HTTP_STATUS).${NC}"
else
  echo -e "${RED}✗ Backend Service mengembalikan status: $HTTP_STATUS.${NC}"
  exit 1
fi

echo "--------------------------------------------------------"
echo -e "${GREEN}🚀 Semua verifikasi berhasil! Sistem lokal siap digunakan.${NC}"