# Garuda Post Hub — Technical Test PT Garuda Cyber Indonesia

[![CI Pipeline](https://github.com/fthrngga/garuda-cyber-technical-test/actions/workflows/ci.yml/badge.svg)](https://github.com/fthrngga/garuda-cyber-technical-test/actions/workflows/ci.yml)

Aplikasi web manajemen post full-stack yang dibangun untuk **Technical Test Programmer — PT Garuda Cyber Indonesia** oleh **Fathur Rangga Hasibuan**.

Proyek ini disusun dalam **satu repository Git (monorepo)** yang mengintegrasikan **Laravel 13 REST API** (Sanctum Token Authentication + MySQL + Repository Pattern + Policy) dengan **Next.js App Router (SSR)** dan komponen antarmuka **DaisyUI**, lengkap dengan **Docker Compose** dan pipeline **GitHub Actions CI/CD**.

---

## Daftar Fitur

### 1. Authentication (Token-Based dengan Laravel Sanctum)
- **Sign Up** (`POST /api/register` & `/register`) — registrasi pengguna baru dengan validasi ketat dan langsung mengembalikan personal access token (`201 Created`).
- **Sign In** (`POST /api/login` & `/login`) — autentikasi pengguna dengan pengembalian Bearer token (`200 OK`, `401 Unauthorized` jika kredensial salah).
- **Sign Out** (`POST /api/logout`) — pencabutan token aktif di server dan pembersihan sesi cookie di sisi Next.js.

### 2. Post Management (CRUD + Otorisasi Kepemilikan)
- **Daftar Post dengan Server-Side Pagination** (`GET /api/posts?page=1&per_page=10`) — mendukung pilihan **5** atau **10** post per halaman dengan metadata pagination lengkap.
- **Detail Post** (`GET /api/posts/{id}` & `/posts/[id]`) — menampilkan artikel lengkap beserta informasi penulis dan waktu publikasi (`404 Not Found` bila tidak ditemukan).
- **Buat Post Baru** (`POST /api/posts` & `/posts/create`) — validasi input lewat `FormRequest` (`201 Created` / `422 Unprocessable Entity`).
- **Edit Post** (`PUT /api/posts/{id}` & `/posts/[id]/edit`) — hanya pemilik post yang diizinkan mengedit (`403 Forbidden` jika user lain mencoba mengakses/memodifikasi).
- **Hapus Post** (`DELETE /api/posts/{id}`) — konfirmasi dialog modal **DaisyUI** dan proteksi `PostPolicy` (`403 Forbidden` untuk non-pemilik).

### 3. Nilai Tambah & Praktik Engineering
- **Antarmuka Bersih DaisyUI v5**: menggunakan komponen `navbar`, `card`, `badge`, `fieldset`, `input`, `textarea`, `alert`, `join` pagination, `avatar`, dan `modal` konfirmasi hapus.
- **Bonus Docker Compose (`docker-compose.yml`)**: menjalankan `mysql`, `laravel` (otomatis migrasi & seeder), dan `nextjs` sekaligus dalam satu perintah.
- **CI/CD Otomatis (GitHub Actions)**: memverifikasi gaya kode PSR-12 (`Laravel Pint`), seluruh Feature Tests (`PHPUnit` terhadap container `MySQL 8.4`), `ESLint`, `TypeScript`, production build `Next.js`, serta validasi `docker compose config`.

---

## Struktur Direktori Monorepo

```text
.
├── .github/
│   └── workflows/
│       └── ci.yml                 # Pipeline CI otomatis (Laravel + MySQL 8.4, Next.js, Docker Compose)
├── laravel/                       # Backend REST API (Laravel 13 + Sanctum + MySQL)
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/Api/   # AuthController & PostController
│   │   │   ├── Requests/          # FormRequest validasi Auth & Post
│   │   │   └── Resources/         # UserResource & PostResource
│   │   ├── Models/                # User & Post
│   │   ├── Policies/              # PostPolicy (otorisasi edit & hapus milik sendiri)
│   │   └── Repositories/          # Repository Pattern (Contracts & Eloquent implementation)
│   ├── database/
│   │   ├── factories/             # UserFactory & PostFactory
│   │   ├── migrations/            # Skema tabel users, personal_access_tokens, posts
│   │   └── seeders/               # DatabaseSeeder (2 akun demo + 15 post sampel)
│   ├── tests/Feature/             # AuthApiTest & PostApiTest (15 tests, 197 assertions)
│   ├── .env.example
│   ├── Dockerfile
│   └── docker-entrypoint.sh
├── nextjs/                        # Frontend Web App (Next.js App Router + TypeScript + DaisyUI)
│   ├── src/
│   │   ├── actions/               # Next.js Server Actions (auth & posts)
│   │   ├── app/                   # App Router SSR routes: (auth) & (protected)
│   │   ├── components/            # Komponen UI DaisyUI (Navbar, Form, Modal, Pagination)
│   │   ├── lib/                   # Server API fetch client & formatter tanggal
│   │   └── types/                 # Definisi tipe TypeScript API & pagination
│   ├── .env.example
│   └── Dockerfile
├── docker-compose.yml             # Orkestrasi full-stack (MySQL 8.4 + Laravel + Next.js)
└── README.md
```

---

## Cara Menginstal & Menjalankan

### Opsi 1 — Docker Compose (Rekomendasi Tercepat / 1 Perintah)

Pastikan **Docker Desktop** / **Docker Engine** sedang berjalan, lalu jalankan di root repository:

```bash
docker compose up --build
```

Layanan akan aktif secara otomatis (termasuk migrasi tabel dan *seeding* 2 akun demo + 15 post):
- **Frontend Next.js (DaisyUI)**: [http://localhost:3000](http://localhost:3000)
- **Backend Laravel REST API**: [http://localhost:8000/api](http://localhost:8000/api)
- **MySQL 8.4 (Host Port)**: `127.0.0.1:3307` *(dipetakan ke `3307` pada host agar tidak bentrok apabila Laragon/XAMPP lokal sedang memakai port `3306`; antar-container Docker tetap berkomunikasi melalui `mysql:3306`)*

Untuk menghentikan seluruh stack:

```bash
docker compose down
```

---

### Opsi 2 — Instalasi Manual (Laragon / Lokal)

#### Prasyarat
- **PHP** >= 8.3 (ekstensi `pdo_mysql`, `mbstring`, `openssl`, `xml`, `fileinfo`)
- **Composer** >= 2.x
- **MySQL** >= 8.0 (atau PostgreSQL)
- **Node.js** >= 20.19 / 22.13 / 24 LTS & **npm**

#### 1. Setup Database MySQL
Buat database kosong pada MySQL lokal Anda:

```sql
CREATE DATABASE garuda_posts CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE garuda_posts_test CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

#### 2. Setup & Jalankan Backend (`/laravel`)

```bash
cd laravel
composer install
cp .env.example .env
php artisan key:generate
```

Sesuaikan kredensial database pada `laravel/.env` bila diperlukan (default cocok dengan Laragon `root` tanpa password):

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=garuda_posts
DB_USERNAME=root
DB_PASSWORD=
```

Jalankan migrasi + seeder data demo, lalu nyalakan server API:

```bash
php artisan migrate --seed
php artisan serve
```

Backend Laravel API akan berjalan di `http://localhost:8000`.

#### 3. Setup & Jalankan Frontend (`/nextjs`)

Buka terminal baru dari root repository:

```bash
cd nextjs
npm install
cp .env.example .env.local
npm run dev
```

Frontend Next.js akan berjalan di `http://localhost:3000`.

---

## Akun Demo (Hasil Seeder)

Seeder otomatis membuat **2 akun pengguna** dan **15 post sampel** bergantian kepemilikannya agar penilai dapat langsung menguji **pagination server-side** (Halaman 1 & 2) sekaligus **proteksi otorisasi antar pengguna (`403 Forbidden`)**:

| Peran | Nama | Email | Password |
| :--- | :--- | :--- | :--- |
| Akun Demo 1 | Fathur Rangga | `fathur@garudacyber.test` | `password123` |
| Akun Demo 2 | Rekan Tim Garuda | `rekan@garudacyber.test` | `password123` |

> Pada halaman Sign In (`/login`), tersedia tombol **Isi Akun Demo** untuk mempercepat pengujian.

---

## Dokumentasi REST API

Semua respons error pada `/api/*` selalu dikembalikan dalam format JSON. Endpoint terproteksi memerlukan header:

```http
Authorization: Bearer <token>
Accept: application/json
```

### Authentication

| Method | Endpoint | Auth | Deskripsi | HTTP Status Code |
| :--- | :--- | :---: | :--- | :--- |
| `POST` | `/api/register` | Publik | Registrasi user baru & mengembalikan token Sanctum | `201`, `422` |
| `POST` | `/api/login` | Publik | Login user & mengembalikan token Sanctum | `200`, `401`, `422` |
| `POST` | `/api/logout` | Bearer | Mencabut token akses aktif | `200`, `401` |
| `GET` | `/api/me` | Bearer | Mengambil profil user yang sedang login | `200`, `401` |

### Post Management (CRUD)

| Method | Endpoint | Auth | Deskripsi | HTTP Status Code |
| :--- | :--- | :---: | :--- | :--- |
| `GET` | `/api/posts` | Bearer | Menampilkan daftar post dengan server-side pagination (`?page=1&per_page=10`, menerima `per_page=5` atau `10`) | `200`, `401` |
| `GET` | `/api/posts/{id}` | Bearer | Menampilkan detail post berdasarkan ID | `200`, `401`, `404` |
| `POST` | `/api/posts` | Bearer | Membuat post baru atas nama user login | `201`, `401`, `422` |
| `PUT` | `/api/posts/{id}` | Bearer (Pemilik) | Mengedit post milik sendiri | `200`, `401`, `403`, `404`, `422` |
| `DELETE` | `/api/posts/{id}` | Bearer (Pemilik) | Menghapus post milik sendiri | `200`, `401`, `403`, `404` |

---

## Pengujian Otomatis & Pemeriksaan Kualitas Kode

### Backend (`/laravel`)
```bash
cd laravel
# Pemeriksaan gaya kode PSR-12
./vendor/bin/pint --test

# Menjalankan seluruh Feature Tests terhadap database MySQL testing
php artisan test
```

### Frontend (`/nextjs`)
```bash
cd nextjs
npm run lint
npm run typecheck
npm run build
```

---

## Catatan Khusus & Keputusan Teknis

1. **Repository Pattern & Policy di Laravel (`/laravel`)**:
   - Lapisan akses data dipisahkan melalui kontrak `PostRepositoryInterface` dan implementasi `EloquentPostRepository` yang didaftarkan via `AppServiceProvider`. Pendekatan ini menjaga `PostController` tetap tipis (*thin controller*), mencegah *N+1 query* dengan *eager loading* relasi `user`, serta memudahkan pengujian dan perawatan jangka panjang.
   - Otorisasi kepemilikan post ditegakkan di backend melalui `PostPolicy` (`update` dan `delete`) serta urutan pengecekan eksplisit (`404` jika post tidak ada -> `403` jika bukan pemilik -> `422` jika payload tidak valid) agar status HTTP selalu konsisten.
2. **Next.js App Router (SSR) + `httpOnly` Cookie untuk Token Sanctum (`/nextjs`)**:
   - Token Bearer dari Laravel Sanctum disimpan pada cookie `httpOnly` (`garuda_token`) melalui Next.js Server Actions, bukan `localStorage`, sehingga lebih aman dari serangan XSS.
   - Halaman daftar post (`/posts`), detail (`/posts/[id]`), dan edit (`/posts/[id]/edit`) dirender secara *Server-Side Rendering (SSR)* melalui Server Components dan berkomunikasi ke Laravel via `API_INTERNAL_URL` (mendukung komunikasi jaringan internal Docker `http://laravel:8000/api` maupun lokal `http://127.0.0.1:8000/api`).
3. **Optimasi Database MySQL**:
   - Seluruh skema dikelola via Laravel Migrations termasuk composite index `['created_at', 'id']` pada tabel `posts` agar pengurutan pagination server-side tetap cepat dan deterministik.
4. **Alur Git & CI/CD (GitHub Actions)**:
   - Setiap tahap fitur dikembangkan di *feature branch* terpisah (`feat/laravel-auth`, `feat/laravel-posts-crud`, `feat/nextjs-app`, `ops/docker-and-docs`) lalu digabung dengan `--no-ff` ke `main`.
   - Workflow `.github/workflows/ci.yml` secara otomatis memvalidasi Pint PSR-12, PHPUnit + MySQL 8.4 service container, ESLint, TypeScript, production build Next.js, dan sintaks `docker-compose.yml` di setiap push.
