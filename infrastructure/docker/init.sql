-- Mengaktifkan ekstensi UUID untuk kompatibilitas client luring
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Konfigurasi timezone default
ALTER SYSTEM SET timezone = 'Asia/Jakarta';
SELECT pg_reload_conf();