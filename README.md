# belajar-vibe-coding

Backend sederhana: **Bun + ElysiaJS + Drizzle ORM + MySQL**.

- `GET /` → `{ "status": "ok" }`
- `GET /todos` → daftar todo dari database (tabel `todos`)
- `POST /api/users` → registrasi user baru (body: `name`, `email`, `password`)
- `POST /api/users/login` → login user (body: `email`, `password`), response `{ "data": "<token>" }`

## Setup

Syarat: [Bun](https://bun.sh) dan MySQL yang berjalan di host (`127.0.0.1:3306`).

```bash
# 1. Install dependencies
bun install

# 2. Atur environment — sesuaikan USER/PASSWORD DATABASE_URL dengan MySQL host kamu
cp .env.example .env

# 3. Pastikan MySQL host jalan dan database-nya sudah ada
mysql -h 127.0.0.1 -u USER -p -e "CREATE DATABASE IF NOT EXISTS belajar_vibe_coding;"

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
