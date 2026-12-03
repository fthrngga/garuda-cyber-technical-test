# Garuda Post Hub

[![CI Pipeline](https://github.com/fthrngga/garuda-cyber-technical-test/actions/workflows/ci.yml/badge.svg)](https://github.com/fthrngga/garuda-cyber-technical-test/actions/workflows/ci.yml)

Aplikasi manajemen post berbasis Laravel REST API dan Next.js App Router (DaisyUI) untuk Technical Test Programmer PT Garuda Cyber Indonesia.

## Fitur Utama

### 1. Authentication (Laravel Sanctum)
- **Sign Up** (`POST /api/register`, `/register`): daftar akun baru dan langsung mendapatkan token akses (`201 Created`).
- **Sign In** (`POST /api/login`, `/login`): login menggunakan email dan password (`200 OK`, `401 Unauthorized` jika kredensial salah).
- **Sign Out** (`POST /api/logout`): menghapus token aktif di server dan membersihkan cookie sesi di Next.js.

### 2. Post Management (CRUD)
- **Daftar Post & Pagination** (`GET /api/posts?page=1&per_page=10`): pagination server-side dengan pilihan 5 atau 10 data per halaman.
- **Detail Post** (`GET /api/posts/{id}`, `/posts/[id]`): menampilkan isi post lengkap beserta nama penulis dan waktu dibuat (`404 Not Found` jika tidak ada).
- **Buat Post** (`POST /api/posts`, `/posts/create`): membuat post baru dengan validasi `FormRequest` (`201 Created` / `422 Unprocessable Entity`).
- **Edit Post** (`PUT /api/posts/{id}`, `/posts/[id]/edit`): hanya bisa diubah oleh pemilik post (`403 Forbidden` jika diakses user lain).
- **Hapus Post** (`DELETE /api/posts/{id}`): hapus post milik sendiri dengan modal konfirmasi DaisyUI dan proteksi `PostPolicy`.

## Struktur Proyek

```text
.
├── .github/workflows/ci.yml    # GitHub Actions CI (Laravel, Next.js, Docker)
├── laravel/                    # Backend REST API (Laravel 13 + Sanctum + MySQL)
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/Api/
│   │   │   ├── Requests/
│   │   │   └── Resources/
│   │   ├── Models/
│   │   ├── Policies/           # Aturan akses pemilik post
│   │   └── Repositories/       # Interface & implementasi Eloquent
│   ├── database/
│   │   ├── factories/
│   │   ├── migrations/
│   │   └── seeders/            # 2 akun demo + 15 post awal
│   ├── tests/Feature/          # AuthApiTest & PostApiTest
│   ├── .env.example
│   ├── Dockerfile
│   └── docker-entrypoint.sh
├── nextjs/                     # Frontend (Next.js App Router + TypeScript + DaisyUI)
│   ├── src/
│   │   ├── actions/            # Server Actions untuk auth & post
│   │   ├── app/                # Halaman (auth) & (protected)
│   │   ├── components/         # Komponen UI DaisyUI
│   │   ├── lib/                # Helper fetch API & format tanggal
│   │   └── types/
│   ├── .env.example
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

## Cara Menjalankan

### Opsi 1: Docker Compose (Disarankan)

Pastikan Docker sudah berjalan, lalu jalankan perintah berikut di root folder proyek:

```bash
docker compose up --build
```

Container akan otomatis menjalankan migrasi database dan mengisi data demo. Setelah selesai, buka:
- **Frontend Next.js**: http://localhost:3000
- **Backend Laravel API**: http://localhost:8000/api
- **MySQL (port host)**: `127.0.0.1:3307` (dipakai port `3307` di host agar tidak bentrok dengan MySQL lokal/Laragon di port `3306`; antar-container tetap memakai `mysql:3306`).

Untuk menghentikan container:

```bash
docker compose down
```

### Opsi 2: Instalasi Manual (Lokal)

#### Prasyarat
- PHP >= 8.3 (ekstensi `pdo_mysql`, `mbstring`, `openssl`, `xml`, `fileinfo`)
- Composer >= 2
- MySQL >= 8.0
- Node.js >= 20.19 / 22.13 / 24 LTS dan npm

#### 1. Buat Database MySQL

```sql
CREATE DATABASE garuda_posts CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE garuda_posts_test CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

#### 2. Jalankan Backend (`/laravel`)

```bash
cd laravel
composer install
cp .env.example .env
php artisan key:generate
```

Sesuaikan konfigurasi database di `laravel/.env` jika perlu:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=garuda_posts
DB_USERNAME=root
DB_PASSWORD=
```

Jalankan migrasi, seeder, dan server:

```bash
php artisan migrate --seed
php artisan serve
```

Backend berjalan di `http://localhost:8000`.

#### 3. Jalankan Frontend (`/nextjs`)

Buka terminal baru dari root folder proyek:

```bash
cd nextjs
npm install
cp .env.example .env.local
npm run dev
```

Frontend berjalan di `http://localhost:3000`.

## Akun Demo (Seeder)

Seeder menyediakan 2 akun dan 15 post yang dibagi ke kedua akun tersebut, sehingga pagination (halaman 1 dan 2) serta pembatasan edit/hapus antar user bisa langsung dicoba:

| Akun | Nama | Email | Password |
| :--- | :--- | :--- | :--- |
| Demo 1 | Fathur Rangga | `fathur@garudacyber.test` | `password123` |
| Demo 2 | Rekan Tim Garuda | `rekan@garudacyber.test` | `password123` |

Di halaman `/login` juga tersedia tombol pintas untuk langsung mengisi salah satu akun demo di atas.

## Daftar Endpoint API

Endpoint yang memerlukan autentikasi memakai header:

```http
Authorization: Bearer <token>
Accept: application/json
```

### Authentication

| Method | Endpoint | Auth | Keterangan | Status Code |
| :--- | :--- | :---: | :--- | :--- |
| `POST` | `/api/register` | Tidak | Registrasi user baru dan mengembalikan token | `201`, `422` |
| `POST` | `/api/login` | Tidak | Login dan mengembalikan token Sanctum | `200`, `401`, `422` |
| `POST` | `/api/logout` | Ya | Menghapus token akses yang sedang dipakai | `200`, `401` |
| `GET` | `/api/me` | Ya | Mengambil data profil user yang login | `200`, `401` |

### Post (CRUD)

| Method | Endpoint | Auth | Keterangan | Status Code |
| :--- | :--- | :---: | :--- | :--- |
| `GET` | `/api/posts` | Ya | Daftar post dengan server-side pagination (`?page=1&per_page=10`, mendukung `per_page` 5 atau 10) | `200`, `401` |
| `GET` | `/api/posts/{id}` | Ya | Detail satu post | `200`, `401`, `404` |
| `POST` | `/api/posts` | Ya | Membuat post baru | `201`, `401`, `422` |
| `PUT` | `/api/posts/{id}` | Ya (Pemilik) | Mengubah post milik sendiri | `200`, `401`, `403`, `404`, `422` |
| `DELETE` | `/api/posts/{id}` | Ya (Pemilik) | Menghapus post milik sendiri | `200`, `401`, `403`, `404` |

## Menjalankan Test & Linter

### Backend (`/laravel`)
```bash
cd laravel
./vendor/bin/pint --test
php artisan test
```

### Frontend (`/nextjs`)
```bash
cd nextjs
npm run lint
npm run typecheck
npm run build
```

## Catatan Teknis

- **Repository Pattern & Policy (Laravel)**: Query database dipisahkan ke `PostRepositoryInterface` dan `EloquentPostRepository` (terdaftar di `AppServiceProvider`) agar controller tetap ringkas dan relasi `user` selalu di-eager load. Hak akses edit dan hapus dicek lewat `PostPolicy`, dengan urutan cek keberadaan data (`404`) lalu kepemilikan (`403`) sebelum validasi input (`422`).
- **SSR & Cookie `httpOnly` (Next.js)**: Token Sanctum disimpan di cookie `httpOnly` (`garuda_token`) lewat Server Actions agar tidak bisa diakses script di browser, sekaligus memungkinkan Server Components mengambil data post langsung dari server (SSR). URL backend dipisahkan antara `API_INTERNAL_URL` (untuk komunikasi antar-container Docker) dan `NEXT_PUBLIC_API_URL`.
- **Database MySQL**: Semua tabel dibuat melalui migration, ditambah composite index `['created_at', 'id']` pada tabel `posts` agar pengurutan pagination tetap cepat.
- **GitHub Actions CI**: Setiap push dan pull request ke `main` otomatis menjalankan cek PSR-12 (`Pint`), `PHPUnit` dengan MySQL 8.4, `ESLint`, `typecheck`, `next build`, serta build dan smoke test `docker compose`.
