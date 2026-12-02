import Link from "next/link";

export default function PostNotFound() {
  return (
    <div className="card bg-base-100 border border-base-300 shadow-sm max-w-lg mx-auto my-8">
      <div className="card-body items-center text-center gap-3 py-10">
        <span className="badge badge-error badge-lg">404</span>
        <h1 className="text-2xl font-bold">Post Tidak Ditemukan</h1>
        <p className="text-sm text-base-content/70">
          Post yang Anda cari tidak tersedia atau telah dihapus oleh penulisnya.
        </p>
        <div className="card-actions pt-2">
          <Link href="/posts" className="btn btn-primary btn-sm">
            Kembali ke Daftar Post
          </Link>
        </div>
      </div>
    </div>
  );
}
