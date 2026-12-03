import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { DeletePostModal } from "@/components/DeletePostModal";
import { NoticeAlert } from "@/components/NoticeAlert";
import { Pagination } from "@/components/Pagination";
import { apiFetch, getCurrentUser } from "@/lib/api";
import { formatDateTimeID } from "@/lib/format";
import type { PaginatedPostsResponse } from "@/types/api";

export const metadata: Metadata = {
  title: "Daftar Post — Garuda Post Hub",
};

interface PostsPageProps {
  searchParams: Promise<{
    page?: string;
    per_page?: string;
    notice?: string;
  }>;
}

export default async function PostsPage({ searchParams }: PostsPageProps) {
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page ?? 1) || 1);
  const perPage = Number(sp.per_page) === 5 ? 5 : 10;

  const [currentUser, postsResult] = await Promise.all([
    getCurrentUser(),
    apiFetch<PaginatedPostsResponse>(
      `/posts?page=${page}&per_page=${perPage}`,
    ),
  ]);

  const posts = postsResult.data?.data ?? [];
  const meta = postsResult.data?.meta ?? {
    current_page: page,
    from: null,
    last_page: 1,
    path: "",
    per_page: perPage,
    to: null,
    total: 0,
  };

  if (postsResult.ok && meta.total > 0 && page > meta.last_page) {
    redirect(`/posts?page=${meta.last_page}&per_page=${perPage}`);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Semua Post</h1>
          <p className="text-sm text-base-content/70 mt-1">
            Jelajahi artikel terbaru dari seluruh pengguna atau kelola post
            milik Anda.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="join">
            <Link
              href="/posts?page=1&per_page=5"
              className={`join-item btn btn-sm ${
                perPage === 5 ? "btn-neutral" : "btn-ghost border-base-300"
              }`}
            >
              5 / hal
            </Link>
            <Link
              href="/posts?page=1&per_page=10"
              className={`join-item btn btn-sm ${
                perPage === 10 ? "btn-neutral" : "btn-ghost border-base-300"
              }`}
            >
              10 / hal
            </Link>
          </div>

          <Link href="/posts/create" className="btn btn-primary btn-sm">
            + Buat Post Baru
          </Link>
        </div>
      </div>

      {sp.notice === "created" && (
        <NoticeAlert message="Post baru berhasil dibuat dan dipublikasikan." />
      )}

      {sp.notice === "deleted" && (
        <NoticeAlert message="Post berhasil dihapus." />
      )}

      {!postsResult.ok && (
        <div role="alert" className="alert alert-error alert-soft text-sm">
          <span>
            {postsResult.message ?? "Gagal memuat daftar post dari server."}
          </span>
        </div>
      )}

      {postsResult.ok && posts.length === 0 ? (
        <div className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="card-body items-center text-center py-12 gap-3">
            <h2 className="card-title">Belum Ada Post</h2>
            <p className="text-sm text-base-content/70 max-w-md">
              Belum ada post yang dipublikasikan pada halaman ini. Mulai buat
              post pertama Anda sekarang.
            </p>
            <Link href="/posts/create" className="btn btn-primary btn-sm mt-2">
              + Buat Post Pertama
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {posts.map((post) => {
            const isOwner = currentUser?.id === post.user_id;
            const excerpt =
              post.content.length > 220
                ? `${post.content.slice(0, 220).trimEnd()}...`
                : post.content;

            return (
              <article
                key={post.id}
                className="card bg-base-100 border border-base-300 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="card-body gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-base-content/65">
                      <span className="font-semibold text-base-content">
                        {post.user?.name ?? "Pengguna"}
                      </span>
                      {isOwner && (
                        <span className="badge badge-primary badge-xs">
                          Milik Anda
                        </span>
                      )}
                      <span>•</span>
                      <time dateTime={post.created_at}>
                        {formatDateTimeID(post.created_at)}
                      </time>
                    </div>
                    <span className="badge badge-ghost badge-xs">
                      #{post.id}
                    </span>
                  </div>

                  <h2 className="card-title text-lg sm:text-xl leading-snug">
                    <Link
                      href={`/posts/${post.id}`}
                      className="hover:text-primary transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h2>

                  <p className="text-sm text-base-content/80 whitespace-pre-line leading-relaxed">
                    {excerpt}
                  </p>

                  <div className="card-actions justify-between items-center pt-2 border-t border-base-200">
                    <Link
                      href={`/posts/${post.id}`}
                      className="btn btn-ghost btn-sm text-primary px-2"
                    >
                      Lihat Detail →
                    </Link>

                    {isOwner && (
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/posts/${post.id}/edit`}
                          className="btn btn-outline btn-sm"
                        >
                          Edit
                        </Link>
                        <DeletePostModal
                          postId={post.id}
                          postTitle={post.title}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {postsResult.ok && (
        <Pagination
          currentPage={meta.current_page}
          lastPage={meta.last_page}
          perPage={meta.per_page}
          total={meta.total}
          from={meta.from}
          to={meta.to}
        />
      )}
    </div>
  );
}
