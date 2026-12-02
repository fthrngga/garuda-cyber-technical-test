"use client";

import { useRef, useState, useTransition } from "react";
import { deletePostAction } from "@/actions/posts";

interface DeletePostModalProps {
  postId: number;
  postTitle: string;
  size?: "xs" | "sm" | "md";
}

export function DeletePostModal({
  postId,
  postTitle,
  size = "sm",
}: DeletePostModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const sizeClass =
    size === "xs" ? "btn-xs" : size === "md" ? "btn-md" : "btn-sm";

  function openModal() {
    setError(null);
    dialogRef.current?.showModal();
  }

  function closeModal() {
    if (!isPending) {
      dialogRef.current?.close();
    }
  }

  function handleConfirmDelete() {
    setError(null);
    startTransition(async () => {
      const result = await deletePostAction(postId);
      if (result?.error) {
        setError(result.error);
      }
    });
  }

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className={`btn btn-outline btn-error ${sizeClass}`}
      >
        Hapus
      </button>

      <dialog ref={dialogRef} className="modal">
        <div className="modal-box space-y-4">
          <h3 className="font-bold text-lg">Konfirmasi Hapus Post</h3>
          <p className="text-sm text-base-content/80">
            Apakah Anda yakin ingin menghapus post{" "}
            <span className="font-semibold text-base-content">
              &ldquo;{postTitle}&rdquo;
            </span>
            ? Tindakan ini tidak dapat dibatalkan.
          </p>

          {error && (
            <div role="alert" className="alert alert-error alert-soft text-sm">
              <span>{error}</span>
            </div>
          )}

          <div className="modal-action">
            <button
              type="button"
              onClick={closeModal}
              disabled={isPending}
              className="btn btn-ghost"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={handleConfirmDelete}
              disabled={isPending}
              className="btn btn-error"
            >
              {isPending && (
                <span className="loading loading-spinner loading-sm" />
              )}
              {isPending ? "Menghapus..." : "Ya, Hapus Post"}
            </button>
          </div>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button type="submit" disabled={isPending}>
            close
          </button>
        </form>
      </dialog>
    </>
  );
}
