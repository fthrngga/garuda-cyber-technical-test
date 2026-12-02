"use client";

import Link from "next/link";
import { useActionState } from "react";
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
    {
      values: {
        title: initialTitle,
        content: initialContent,
      },
    },
  );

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

        <form action={formAction} className="space-y-4">
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Judul Post</legend>
            <input
              type="text"
              name="title"
              defaultValue={state.values?.title ?? initialTitle}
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
              defaultValue={state.values?.content ?? initialContent}
              placeholder="Tulis isi post secara lengkap (minimal 10 karakter)..."
              className={`textarea w-full leading-relaxed ${state.fieldErrors?.content ? "textarea-error" : ""}`}
              required
              minLength={10}
            />
            {state.fieldErrors?.content && (
              <p className="label text-error text-xs">
                {state.fieldErrors.content[0]}
              </p>
            )}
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
