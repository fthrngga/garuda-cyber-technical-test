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
                'title' => 'Memisahkan Query Database dengan Repository Pattern di Laravel',
                'content' => "Memindahkan query Eloquent ke class repository membuat controller lebih rapi dan fokus menangani request serta response.\n\nDengan mendaftarkan interface di AppServiceProvider, implementasi query juga lebih mudah diubah atau diuji tanpa membongkar kode controller.",
            ],
            [
                'title' => 'Autentikasi Token di REST API Menggunakan Laravel Sanctum',
                'content' => "Laravel Sanctum cocok untuk aplikasi yang backend dan frontend-nya dipisah seperti Laravel dan Next.js.\n\nSetiap request ke endpoint terproteksi cukup menyertakan header Authorization Bearer, dan saat user logout token aktifnya langsung dihapus dari tabel personal_access_tokens.",
            ],
            [
                'title' => 'Menggunakan Server Components pada Next.js App Router',
                'content' => "Dengan Server Components, halaman daftar post bisa mengambil data pagination langsung dari sisi server sebelum dikirim ke browser.\n\nCara ini membuat tampilan awal muncul lebih cepat dan ukuran JavaScript di browser tetap ringan.",
            ],
            [
                'title' => 'Membatasi Akses Edit dan Hapus Data dengan Laravel Policy',
                'content' => "Cek login saja belum cukup untuk endpoint ubah dan hapus data. Laravel Policy dipakai untuk memastikan hanya pemilik post yang boleh melakukan PUT atau DELETE.\n\nJika user lain mencoba mengubah post yang bukan miliknya, backend akan menolak permintaan tersebut dengan status 403 Forbidden.",
            ],
            [
                'title' => 'Membangun Tampilan Antarmuka Cepat dengan DaisyUI',
                'content' => "DaisyUI menyediakan komponen siap pakai di atas Tailwind CSS seperti navbar, card, badge, alert, modal, dan pagination.\n\nDengan komponen bawaan tersebut, tampilan aplikasi tetap bersih dan responsif tanpa perlu menulis CSS kustom yang panjang.",
            ],
            [
                'title' => 'Pagination Server-Side dan Index Sederhana di MySQL',
                'content' => "Pagination di sisi server mencegah backend mengambil seluruh isi tabel sekaligus ke memori. Menambahkan composite index pada kolom created_at dan id membantu proses pengurutan data terbaru.\n\nSelain itu, eager loading relasi user mencegah masalah N+1 query saat menampilkan daftar post.",
            ],
            [
                'title' => 'Menjalankan Test Otomatis Setiap Push dengan GitHub Actions',
                'content' => "GitHub Actions membantu mengecek kode secara otomatis tiap kali ada perubahan di repository, mulai dari cek format PSR-12 dengan Laravel Pint sampai menjalankan PHPUnit terhadap database MySQL.\n\nDi sisi frontend, ESLint, pengecekan TypeScript, dan build Next.js juga dijalankan otomatis untuk menangkap error lebih awal.",
            ],
            [
                'title' => 'Penggunaan HTTP Status Code pada REST API',
                'content' => 'Pemilihan status code yang tepat seperti 200 untuk sukses, 201 saat data baru dibuat, 401 saat belum login, 403 saat akses ditolak, 404 jika data tidak ditemukan, dan 422 saat validasi gagal membuat API lebih mudah dipahami oleh tim frontend maupun mobile.',
            ],
            [
                'title' => 'Menjalankan Backend, Frontend, dan MySQL dengan Docker Compose',
                'content' => "Dengan Docker Compose, layanan MySQL, Laravel API, dan Next.js bisa dijalankan bersamaan cukup lewat satu perintah.\n\nHealthcheck pada container MySQL memastikan migrasi database baru berjalan setelah MySQL benar-benar siap menerima koneksi.",
            ],
            [
                'title' => 'Validasi Input Terpisah Menggunakan FormRequest',
                'content' => "Menaruh aturan validasi di class FormRequest membuat controller tidak penuh dengan blok validasi.\n\nSaat input tidak sesuai aturan, Laravel otomatis mengembalikan response JSON 422 yang langsung bisa ditampilkan di bawah masing-masing input pada form Next.js.",
            ],
            [
                'title' => 'Menyimpan Token Login di Cookie httpOnly',
                'content' => "Menyimpan token akses di cookie httpOnly lewat Server Actions lebih aman dibanding localStorage karena tidak bisa dibaca lewat script di browser.\n\nCookie juga terbaca otomatis oleh Server Components saat Next.js melakukan render di sisi server.",
            ],
            [
                'title' => 'Menjaga Konsistensi Gaya Kode PHP dengan Laravel Pint',
                'content' => "Laravel Pint memudahkan tim menjaga format kode PHP sesuai standar PSR-12 tanpa harus merapikannya secara manual satu per satu.\n\nSaat code review, tim bisa fokus ke alur logika dan potensi bug daripada format penulisan.",
            ],
            [
                'title' => 'Membiasakan Feature Branch dan Pesan Commit yang Jelas',
                'content' => "Mengerjakan fitur di branch terpisah sebelum digabung ke main membuat riwayat perubahan lebih mudah dibaca.\n\nJika sewaktu-waktu ada masalah, perubahan fitur tertentu juga jauh lebih mudah dilacak.",
            ],
            [
                'title' => 'Pentingnya Feature Test untuk Endpoint CRUD',
                'content' => "Menulis feature test yang mencakup skenario berhasil maupun gagal (401, 403, 404, 422) sangat membantu saat melakukan refactoring.\n\nDengan trait RefreshDatabase, setiap test berjalan pada kondisi tabel yang bersih sehingga hasilnya selalu konsisten.",
            ],
            [
                'title' => 'Menyusun README yang Ringkas dan Jelas untuk Tim',
                'content' => 'README yang mencantumkan prasyarat, cara instalasi manual, opsi Docker Compose, akun demo, serta daftar endpoint API membantu rekan tim menjalankan proyek di perangkat masing-masing dalam waktu singkat.',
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
