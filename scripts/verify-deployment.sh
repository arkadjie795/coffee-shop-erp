#!/bin/bash

# Warna untuk output terminal
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo "🔍 Memulai Verifikasi Deployment Infrastruktur Lokal..."
echo "--------------------------------------------------------"

# 1. Verifikasi Status Docker Compose
echo "[1/3] Mengecek status container Docker..."
# Penambahan -f untuk mengarahkan eksekusi ke file di dalam folder infrastructure
if [ $(docker-compose -f infrastructure/docker-compose.yml ps -q | wc -l) -gt 0 ]; then
  echo -e "${GREEN}✓ Docker containers sedang berjalan.${NC}"
else
  echo -e "${RED}✗ Docker containers tidak aktif atau tidak ditemukan.${NC}"
  echo -e "${RED}  Tips: Masuk ke folder infrastructure (cd infrastructure) lalu jalankan 'docker-compose up -d'${NC}"
  exit 1
fi

# 2. Verifikasi Koneksi Database PostgreSQL
echo "[2/3] Menguji koneksi & kesiapan PostgreSQL..."
# Penambahan -f infrastructure/docker-compose.yml 
# (Pastikan service name di docker-compose Anda adalah 'postgres-db', user 'erp_user', dan DB 'coffee_shop_erp')
docker-compose -f infrastructure/docker-compose.yml exec -T postgres-db pg_isready -U erp_user -d coffee_shop_erp > /dev/null 2>&1
if [ $? -eq 0 ]; then
  echo -e "${GREEN}✓ Database PostgreSQL siap menerima koneksi.${NC}"
else
  echo -e "${RED}✗ Database tidak merespon atau belum siap.${NC}"
  exit 1
fi

# 3. Verifikasi Health Check Endpoint NestJS
echo "[3/3] Memeriksa API Health Endpoint..."
# Asumsi port backend berjalan di 3000
HTTP_STATUS=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/api/health)
if [ "$HTTP_STATUS" -eq 200 ]; then
  echo -e "${GREEN}✓ Backend Service sehat (HTTP 200 OK).${NC}"
else
  echo -e "${RED}✗ Backend Service mengembalikan status: $HTTP_STATUS.${NC}"
  exit 1
fi

echo "--------------------------------------------------------"
echo -e "${GREEN}🚀 Semua verifikasi berhasil! Sistem lokal siap digunakan.${NC}"