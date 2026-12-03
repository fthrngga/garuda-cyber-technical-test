import Link from "next/link";

interface PaginationProps {
  currentPage: number;
  lastPage: number;
  perPage: number;
  total: number;
  from: number | null;
  to: number | null;
}

function getVisiblePages(currentPage: number, lastPage: number): (number | "ellipsis")[] {
  if (lastPage <= 7) {
    return Array.from({ length: lastPage }, (_, index) => index + 1);
  }

  const pages: (number | "ellipsis")[] = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(lastPage - 1, currentPage + 1);

  if (start > 2) {
    pages.push("ellipsis");
  }

  for (let p = start; p <= end; p += 1) {
    pages.push(p);
  }

  if (end < lastPage - 1) {
    pages.push("ellipsis");
  }

  pages.push(lastPage);
  return pages;
}

export function Pagination({
  currentPage,
  lastPage,
  perPage,
  total,
  from,
  to,
}: PaginationProps) {
  const visiblePages = getVisiblePages(currentPage, lastPage);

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

          {visiblePages.map((item, idx) =>
            item === "ellipsis" ? (
              <button
                key={`ellipsis-${idx}`}
                type="button"
                disabled
                className="join-item btn btn-sm btn-disabled"
              >
                …
              </button>
            ) : (
              <Link
                key={item}
                href={`/posts?page=${item}&per_page=${perPage}`}
                className={`join-item btn btn-sm ${
                  item === currentPage ? "btn-primary" : ""
                }`}
              >
                {item}
              </Link>
            ),
          )}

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
