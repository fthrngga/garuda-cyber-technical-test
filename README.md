# Garuda Post Hub — Technical Test PT Garuda Cyber Indonesia

Aplikasi manajemen post full-stack berbasis **Laravel REST API** (Sanctum Token Authentication + MySQL + Repository Pattern) dan **Next.js App Router** (SSR + TypeScript + DaisyUI) dalam satu monorepo dengan pipeline **GitHub Actions CI/CD**.

## Struktur Direktori

```text
.
├── .github/workflows/ci.yml   # Pipeline CI otomatis (Pint PSR-12, PHPUnit + MySQL 8.4, ESLint, Typecheck, Build)
├── laravel/                   # Backend REST API (Laravel 13 + Sanctum + MySQL)
└── nextjs/                    # Frontend Web App (Next.js App Router + Tailwind CSS + DaisyUI)
```

## Tech Stack

- **Backend**: Laravel 13, Laravel Sanctum (Token-based Auth), MySQL 8.4, Repository Pattern, Laravel Pint (PSR-12)
- **Frontend**: Next.js (App Router + SSR), TypeScript, Tailwind CSS v4, DaisyUI v5
- **DevOps & CI/CD**: GitHub Actions (automated testing & build checks), Docker Compose *(ditambahkan pada tahap akhir)*

## Tahapan Pengembangan

- [x] **Tahap 1**: Inisialisasi Monorepo (`/laravel`, `/nextjs`), konfigurasi MySQL, DaisyUI, dan GitHub Actions CI/CD
- [x] **Tahap 2**: Backend Authentication API (`POST /api/register`, `POST /api/login`, `POST /api/logout`) & Feature Tests
- [ ] **Tahap 3**: Backend Post CRUD API, Server-Side Pagination, Repository Pattern, Authorization Policy, Seeder & Feature Tests
- [ ] **Tahap 4**: Frontend Next.js App Router (SSR) & Antarmuka DaisyUI lengkap
- [ ] **Tahap 5**: Konfigurasi Docker Compose Full-Stack & Dokumentasi Instalasi Lengkap
