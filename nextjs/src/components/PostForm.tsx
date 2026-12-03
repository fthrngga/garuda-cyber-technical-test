"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { createPostAction, updatePostAction } from "@/actions/posts";
import type { ActionState } from "@/types/api";

interface PostFormProps {
  mode: "create" | "edit";
  postId?: number;
  initialTitle?: string;
  initialContent?: string;
}

export function PostForm({
  mode,
  postId,
  initialTitle = "",
  initialContent = "",
}: PostFormProps) {
  const action =
    mode === "edit" && postId !== undefined
      ? updatePostAction.bind(null, postId)
      : createPostAction;

  const [state, formAction, isPending] = useActionState<ActionState, FormData>(
    action,
    {},
  );
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);

  const cancelHref =
    mode === "edit" && postId !== undefined ? `/posts/${postId}` : "/posts";

  return (
    <div className="card bg-base-100 shadow-sm border border-base-300">
      <div className="card-body gap-4">
        <div>
          <h1 className="text-2xl font-bold">
            {mode === "edit" ? "Edit Post" : "Buat Post Baru"}
          </h1>
          <p className="text-sm text-base-content/70">
            {mode === "edit"
              ? "Perbarui judul atau isi artikel Anda."
              : "Tulis judul dan konten post baru untuk dipublikasikan."}
          </p>
        </div>

        {state.error && (
          <div role="alert" className="alert alert-error alert-soft text-sm">
            <span>{state.error}</span>
          </div>
        )}

        <form action={formAction} className="space-y-4" noValidate>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Judul Post</legend>
            <input
              type="text"
              name="title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Minimal 3 karakter..."
              className={`input w-full ${state.fieldErrors?.title ? "input-error" : ""}`}
              required
              minLength={3}
              maxLength={255}
            />
            {state.fieldErrors?.title && (
              <p className="label text-error text-xs">
                {state.fieldErrors.title[0]}
              </p>
            )}
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">Konten</legend>
            <textarea
              name="content"
              rows={8}
              value={content}
              onChange={(event) => setContent(event.target.value)}
              placeholder="Tulis isi post secara lengkap (minimal 10 karakter)..."
              className={`textarea w-full leading-relaxed ${state.fieldErrors?.content ? "textarea-error" : ""}`}
              required
              minLength={10}
            />
            <div className="flex items-center justify-between pt-1">
              {state.fieldErrors?.content ? (
                <p className="label text-error text-xs p-0">
                  {state.fieldErrors.content[0]}
                </p>
              ) : (
                <span className="text-xs text-base-content/50">
                  Minimal 10 karakter
                </span>
              )}
              <span className="text-xs text-base-content/50">
                {content.trim().length} karakter
              </span>
            </div>
          </fieldset>

          <div className="flex items-center justify-end gap-2 pt-2">
            <Link href={cancelHref} className="btn btn-ghost">
              Batal
            </Link>
            <button
              type="submit"
              disabled={isPending}
              className="btn btn-primary"
            >
              {isPending && (
                <span className="loading loading-spinner loading-sm" />
              )}
              {isPending
                ? "Menyimpan..."
                : mode === "edit"
                  ? "Simpan Perubahan"
                  : "Publikasikan Post"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
