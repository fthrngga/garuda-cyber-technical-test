import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostForm } from "@/components/PostForm";
import { apiFetch, getCurrentUser } from "@/lib/api";
import type { SinglePostResponse } from "@/types/api";

export const metadata: Metadata = {
  title: "Edit Post — Garuda Post Hub",
};

interface EditPostPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditPostPage({ params }: EditPostPageProps) {
  const { id } = await params;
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
          <span>{result.message ?? "Gagal memuat data post."}</span>
        </div>
        <Link href="/posts" className="btn btn-outline btn-sm">
          ← Kembali ke Daftar Post
        </Link>
      </div>
    );
  }

  const post = result.data.data;

  if (currentUser?.id !== post.user_id) {
    return (
      <div className="card bg-base-100 border border-base-300 shadow-sm max-w-lg mx-auto my-8">
        <div className="card-body items-center text-center gap-3 py-10">
          <span className="badge badge-error badge-lg">403 Forbidden</span>
          <h1 className="text-2xl font-bold">Akses Ditolak</h1>
          <p className="text-sm text-base-content/70">
            Anda hanya dapat mengedit post milik Anda sendiri.
          </p>
          <div className="card-actions pt-2">
            <Link
              href={`/posts/${post.id}`}
              className="btn btn-primary btn-sm"
            >
              Kembali ke Detail Post
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 max-w-3xl mx-auto">
      <div className="breadcrumbs text-sm">
        <ul>
          <li>
            <Link href="/posts">Semua Post</Link>
          </li>
          <li>
            <Link href={`/posts/${post.id}`}>Post #{post.id}</Link>
          </li>
          <li>Edit</li>
        </ul>
      </div>

      <PostForm
        mode="edit"
        postId={post.id}
        initialTitle={post.title}
        initialContent={post.content}
      />
    </div>
  );
}
