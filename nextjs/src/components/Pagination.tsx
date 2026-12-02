import Link from "next/link";

interface PaginationProps {
  currentPage: number;
  lastPage: number;
  perPage: number;
  total: number;
  from: number | null;
  to: number | null;
}

export function Pagination({
  currentPage,
  lastPage,
  perPage,
  total,
  from,
  to,
}: PaginationProps) {
  const pages = Array.from({ length: lastPage }, (_, index) => index + 1);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-base-300">
      <p className="text-sm text-base-content/70">
        {total > 0 && from !== null && to !== null
          ? `Menampilkan ${from}–${to} dari ${total} post (Halaman ${currentPage} dari ${lastPage})`
          : "Belum ada post yang tersedia"}
      </p>

      {lastPage > 1 && (
        <div className="join">
          {currentPage > 1 ? (
            <Link
              href={`/posts?page=${currentPage - 1}&per_page=${perPage}`}
              className="join-item btn btn-sm"
            >
              « Sebelumnya
            </Link>
          ) : (
            <button
              type="button"
              disabled
              className="join-item btn btn-sm btn-disabled"
            >
              « Sebelumnya
            </button>
          )}

          {pages.map((page) => (
            <Link
              key={page}
              href={`/posts?page=${page}&per_page=${perPage}`}
              className={`join-item btn btn-sm ${
                page === currentPage ? "btn-primary" : ""
              }`}
            >
              {page}
            </Link>
          ))}

          {currentPage < lastPage ? (
            <Link
              href={`/posts?page=${currentPage + 1}&per_page=${perPage}`}
              className="join-item btn btn-sm"
            >
              Berikutnya »
            </Link>
          ) : (
            <button
              type="button"
              disabled
              className="join-item btn btn-sm btn-disabled"
            >
              Berikutnya »
            </button>
          )}
        </div>
      )}
    </div>
  );
}
