<?php

namespace Database\Seeders;

use App\Models\Post;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $fathur = User::updateOrCreate(
            ['email' => 'fathur@garudacyber.test'],
            [
                'name' => 'Fathur Rangga',
                'password' => 'password123',
            ],
        );

        $rekan = User::updateOrCreate(
            ['email' => 'rekan@garudacyber.test'],
            [
                'name' => 'Rekan Tim Garuda',
                'password' => 'password123',
            ],
        );

        if (Post::query()->exists()) {
            return;
        }

        $samplePosts = [
            [
                'title' => 'Arsitektur REST API Modular dengan Laravel dan Repository Pattern',
                'content' => "Memisahkan lapisan akses data menggunakan Repository Pattern memudahkan pengujian unit, menjaga controller tetap ringkas, dan memastikan query Eloquent terkendali secara terpusat.\n\nDengan dependency injection lewat Service Provider, implementasi repository dapat ditukar atau diperluas tanpa mengubah kontrak di sisi controller.",
            ],
            [
                'title' => 'Keamanan Token-Based Authentication Menggunakan Laravel Sanctum',
                'content' => "Laravel Sanctum menyediakan personal access token yang ringan dan aman untuk arsitektur backend-frontend terpisah seperti Laravel dan Next.js.\n\nSetiap permintaan ke endpoint terproteksi diverifikasi lewat header Authorization Bearer, dan token langsung dicabut saat pengguna melakukan Sign Out.",
            ],
            [
                'title' => 'Server-Side Rendering pada Next.js App Router untuk Performa Optimal',
                'content' => "Menggunakan Server Components di Next.js App Router membuat data pagination dimuat langsung dari server sebelum dikirim ke browser.\n\nHasilnya adalah waktu tampil awal yang lebih cepat, beban JavaScript klien yang lebih ringan, serta penanganan sesi autentikasi yang lebih aman.",
            ],
            [
                'title' => 'Menerapkan Authorization Policy agar Data Antar Pengguna Tetap Aman',
                'content' => "Validasi autentikasi saja tidak cukup untuk operasi ubah dan hapus data. Laravel Policy memastikan bahwa hanya pemilik sah sebuah post yang diizinkan melakukan PUT atau DELETE.\n\nJika pengguna lain mencoba memodifikasi post yang bukan miliknya, API secara konsisten mengembalikan status HTTP 403 Forbidden.",
            ],
            [
                'title' => 'Desain Antarmuka Bersih dan Konsisten Menggunakan DaisyUI',
                'content' => "DaisyUI mempercepat pengembangan antarmuka berbasis Tailwind CSS dengan komponen siap pakai seperti navbar, card, badge, alert, modal, dan pagination join.\n\nKonsistensi tema dan tipografi membuat pengalaman pengguna tetap nyaman di layar desktop maupun perangkat mobile.",
            ],
            [
                'title' => 'Optimasi Kueri Pagination Server-Side di MySQL 8',
                'content' => "Pagination server-side mencegah aplikasi memuat ribuan baris sekaligus ke memori. Menambahkan composite index pada kolom created_at dan id mempercepat pengurutan halaman terbaru.\n\nEager loading relasi penulis juga menghilangkan masalah N+1 query pada daftar post.",
            ],
            [
                'title' => 'Membangun Pipeline CI/CD Otomatis dengan GitHub Actions',
                'content' => "Setiap push ke repository dapat langsung diverifikasi secara otomatis oleh GitHub Actions, mulai dari pemeriksaan gaya kode PSR-12 dengan Laravel Pint hingga eksekusi Feature Test menggunakan container MySQL 8.4.\n\nDi sisi frontend, ESLint, TypeScript type checking, dan production build Next.js memastikan tidak ada regresi sebelum kode dirilis.",
            ],
            [
                'title' => 'Konvensi HTTP Status Code pada RESTful API Modern',
                'content' => 'Menggunakan kode status HTTP yang akurat — 200 untuk operasi sukses, 201 saat resource dibuat, 401 untuk belum terautentikasi, 403 untuk akses ditolak, 404 saat data tidak ditemukan, dan 422 untuk kegagalan validasi — memudahkan integrasi lintas tim frontend maupun mobile.',
            ],
            [
                'title' => 'Orkestrasi Full-Stack Lokal dengan Docker Compose',
                'content' => "Docker Compose memungkinkan tim menjalankan MySQL, Laravel API, dan Next.js App Router secara bersamaan hanya dengan satu perintah.\n\nHealthcheck database memastikan migrasi Laravel baru berjalan setelah layanan MySQL benar-benar siap menerima koneksi.",
            ],
            [
                'title' => 'Strategi Validasi Input yang Terstruktur dengan FormRequest',
                'content' => "Memindahkan aturan validasi ke kelas FormRequest khusus menjaga controller tetap bersih dan mudah dibaca.\n\nSaat validasi gagal, Laravel secara otomatis mengembalikan respons JSON 422 terstruktur yang dapat langsung dipetakan ke pesan error per kolom pada form Next.js.",
            ],
            [
                'title' => 'Mengelola Sesi Token Secara Aman dengan httpOnly Cookie',
                'content' => "Menyimpan token akses di httpOnly cookie pada sisi server Next.js mengurangi risiko pencurian token melalui serangan XSS dibandingkan penyimpanan di localStorage.\n\nCookie dikirim otomatis saat Server Actions atau Server Components memanggil Laravel REST API.",
            ],
            [
                'title' => 'Standar Kode PSR-12 dan Otomatisasi Formatting di Tim Engineering',
                'content' => "Menjaga konsistensi gaya penulisan kode PHP di dalam tim menjadi jauh lebih mudah ketika Laravel Pint diintegrasikan ke alur pengembangan dan pipeline CI.\n\nCode review bisa berfokus pada logika bisnis dan arsitektur, bukan perdebatan spasi atau kurung kurawal.",
            ],
            [
                'title' => 'Pola Feature Branch dan Conventional Commits pada Git',
                'content' => 'Mengembangkan tiap fitur di branch terpisah seperti feat/laravel-auth dan feat/laravel-posts-crud lalu menggabungkannya dengan merge commit yang rapi memudahkan pelacakan riwayat perubahan serta rollback bila dibutuhkan.',
            ],
            [
                'title' => 'Menulis Feature Test End-to-End untuk Endpoint API',
                'content' => "Feature test yang mencakup skenario sukses maupun skenario gagal (401, 403, 404, 422) memberi kepercayaan diri tinggi saat melakukan refactoring.\n\nDengan trait RefreshDatabase, setiap kasus uji berjalan terisolasi dan deterministik.",
            ],
            [
                'title' => 'Dokumentasi Teknis yang Ramah Pengembang Baru',
                'content' => 'README yang memuat prasyarat lingkungan, langkah instalasi manual, opsi Docker Compose, akun demo, serta daftar kontrak endpoint API membantu anggota tim maupun penilai menjalankan aplikasi dalam hitungan menit.',
            ],
        ];

        $baseTime = now()->subDays(count($samplePosts));

        foreach ($samplePosts as $index => $item) {
            $owner = $index % 2 === 0 ? $fathur : $rekan;
            $timestamp = $baseTime->copy()->addHours(($index + 1) * 12);

            Post::create([
                'user_id' => $owner->id,
                'title' => $item['title'],
                'content' => $item['content'],
                'created_at' => $timestamp,
                'updated_at' => $timestamp,
            ]);
        }
    }
}
