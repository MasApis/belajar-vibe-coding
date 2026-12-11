# belajar-vibe-coding

Backend sederhana: **Bun + ElysiaJS + Drizzle ORM + MySQL**.

- `GET /` → `{ "status": "ok" }`
- `GET /todos` → daftar todo dari database (tabel `todos`)
- `POST /api/users` → registrasi user baru (body: `name`, `email`, `password`)

## Setup

Syarat: [Bun](https://bun.sh) dan MySQL (lokal atau lewat Docker Compose).

```bash
# 1. Install dependencies
bun install

# 2. Atur environment (sesuaikan DATABASE_URL dengan MySQL kamu)
cp .env.example .env

# 3. Jalankan MySQL — pilih salah satu:
docker compose up -d        # MySQL di 127.0.0.1:3307, lihat docker-compose.yml
# ...atau pakai MySQL lokal yang sudah jalan, sesuaikan DATABASE_URL di .env

# 4. Buat tabel (migration)
bun run db:migrate

# 5. Jalankan server
bun run dev                 # http://localhost:3000
```

Uji:

```bash
curl localhost:3000/
curl localhost:3000/todos
```

## Scripts

| Script | Fungsi |
| --- | --- |
| `bun run dev` | Jalan dengan watch mode |
| `bun run start` | Jalan tanpa watch |
| `bun run db:generate` | Generate migration dari `src/db/schema.ts` |
| `bun run db:migrate` | Jalankan migration ke database |
| `bun run db:push` | Push schema langsung ke DB (tanpa migration file) |

## Struktur

```
src/
  index.ts
  routes/
    users-route.ts
  services/
    users-service.ts
  db/
    index.ts    koneksi pool + instance Drizzle
    schema.ts   definisi tabel
drizzle/        file migration hasil db:generate
drizzle.config.ts
```
