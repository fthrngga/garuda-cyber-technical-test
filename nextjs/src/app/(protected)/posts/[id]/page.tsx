import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DeletePostModal } from "@/components/DeletePostModal";
import { apiFetch, getCurrentUser } from "@/lib/api";
import { formatDateTimeID, getInitials } from "@/lib/format";
import type { SinglePostResponse } from "@/types/api";

export const metadata: Metadata = {
  title: "Detail Post — Garuda Post Hub",
};

interface PostDetailPageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string }>;
}

export default async function PostDetailPage({
  params,
  searchParams,
}: PostDetailPageProps) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const postId = Number(id);

  if (!Number.isInteger(postId) || postId <= 0) {
    notFound();
  }

  const [currentUser, result] = await Promise.all([
    getCurrentUser(),
    apiFetch<SinglePostResponse>(`/posts/${postId}`),
  ]);

  if (result.status === 404) {
    notFound();
  }

  if (!result.ok || !result.data?.data) {
    return (
      <div className="space-y-4 max-w-3xl mx-auto">
        <div role="alert" className="alert alert-error alert-soft">
          <span>{result.message ?? "Gagal memuat detail post."}</span>
        </div>
        <Link href="/posts" className="btn btn-outline btn-sm">
          ← Kembali ke Daftar Post
        </Link>
      </div>
    );
  }

  const post = result.data.data;
  const isOwner = currentUser?.id === post.user_id;

  return (
    <div className="space-y-4 max-w-3xl mx-auto">
      <div className="breadcrumbs text-sm">
        <ul>
          <li>
            <Link href="/posts">Semua Post</Link>
          </li>
          <li>Post #{post.id}</li>
        </ul>
      </div>

      {sp.notice === "updated" && (
        <div role="alert" className="alert alert-success alert-soft text-sm">
          <span>Perubahan post berhasil disimpan.</span>
        </div>
      )}

      <article className="card bg-base-100 border border-base-300 shadow-sm">
        <div className="card-body gap-6">
          <div className="space-y-3 border-b border-base-200 pb-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="avatar avatar-placeholder">
                  <div className="bg-neutral text-neutral-content w-10 rounded-full">
                    <span className="text-xs font-semibold">
                      {getInitials(post.user?.name)}
                    </span>
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm">
                      {post.user?.name ?? "Pengguna"}
                    </span>
                    {isOwner && (
                      <span className="badge badge-primary badge-xs">
                        Milik Anda
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-base-content/60">
                    Dipublikasikan {formatDateTimeID(post.created_at)}
                    {post.updated_at !== post.created_at
                      ? ` • Diperbarui ${formatDateTimeID(post.updated_at)}`
                      : ""}
                  </p>
                </div>
              </div>

              {isOwner && (
                <div className="flex items-center gap-2">
                  <Link
                    href={`/posts/${post.id}/edit`}
                    className="btn btn-outline btn-sm"
                  >
                    Edit Post
                  </Link>
                  <DeletePostModal postId={post.id} postTitle={post.title} />
                </div>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold leading-tight">
              {post.title}
            </h1>
          </div>

          <div className="text-base leading-relaxed whitespace-pre-line text-base-content/90">
            {post.content}
          </div>

          <div className="pt-4 border-t border-base-200 flex items-center justify-between">
            <Link href="/posts" className="btn btn-ghost btn-sm">
              ← Kembali ke Semua Post
            </Link>
            <span className="text-xs text-base-content/50">
              ID Post #{post.id}
            </span>
          </div>
        </div>
      </article>
    </div>
  );
}
