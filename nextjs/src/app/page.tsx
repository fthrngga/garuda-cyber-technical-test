export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="navbar bg-base-100 shadow-sm px-4 sm:px-8">
        <div className="flex-1">
          <span className="text-xl font-bold tracking-tight">
            Garuda Post Hub
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="badge badge-primary badge-outline">
            Next.js App Router
          </span>
          <span className="badge badge-neutral">DaisyUI</span>
        </div>
      </header>

      <main className="hero flex-1 py-12 px-4">
        <div className="hero-content text-center max-w-2xl">
          <div className="card bg-base-100 shadow-md w-full">
            <div className="card-body items-center text-center gap-4">
              <div className="badge badge-secondary">
                PT Garuda Cyber Indonesia — Technical Test
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold">
                Laravel REST API + Next.js App Router
              </h1>
              <p className="text-base-content/75">
                Fondasi monorepo telah siap dengan Laravel 13 Sanctum API,
                MySQL, Next.js App Router, Tailwind CSS, DaisyUI, dan pipeline
                GitHub Actions CI/CD.
              </p>
              <div className="card-actions justify-center pt-2">
                <span className="btn btn-primary">Tahap 1 — Fondasi Siap</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
