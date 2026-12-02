"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AUTH_COOKIE_NAME, apiFetch } from "@/lib/api";
import type { ActionState, SinglePostResponse } from "@/types/api";

export async function createPostAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const title = String(formData.get("title") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();

  const result = await apiFetch<SinglePostResponse>("/posts", {
    method: "POST",
    body: JSON.stringify({ title, content }),
  });

  if (result.status === 401) {
    const cookieStore = await cookies();
    cookieStore.delete(AUTH_COOKIE_NAME);
    redirect("/login");
  }

  if (!result.ok) {
    return {
      error: result.message ?? "Gagal membuat post baru.",
      fieldErrors: result.errors,
      values: { title, content },
    };
  }

  revalidatePath("/posts");
  redirect("/posts?notice=created");
}

export async function updatePostAction(
  postId: number,
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const title = String(formData.get("title") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();

  const result = await apiFetch<SinglePostResponse>(`/posts/${postId}`, {
    method: "PUT",
    body: JSON.stringify({ title, content }),
  });

  if (result.status === 401) {
    const cookieStore = await cookies();
    cookieStore.delete(AUTH_COOKIE_NAME);
    redirect("/login");
  }

  if (!result.ok) {
    return {
      error: result.message ?? "Gagal memperbarui post.",
      fieldErrors: result.errors,
      values: { title, content },
    };
  }

  revalidatePath("/posts");
  revalidatePath(`/posts/${postId}`);
  redirect(`/posts/${postId}?notice=updated`);
}

export async function deletePostAction(
  postId: number,
): Promise<{ error?: string }> {
  const result = await apiFetch<{ message: string }>(`/posts/${postId}`, {
    method: "DELETE",
  });

  if (result.status === 401) {
    const cookieStore = await cookies();
    cookieStore.delete(AUTH_COOKIE_NAME);
    redirect("/login");
  }

  if (!result.ok) {
    return {
      error: result.message ?? "Gagal menghapus post.",
    };
  }

  revalidatePath("/posts");
  redirect("/posts?notice=deleted");
}
