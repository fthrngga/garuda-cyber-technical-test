"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AUTH_COOKIE_NAME, apiFetch, getAuthToken } from "@/lib/api";
import type { ActionState, AuthResponse } from "@/types/api";

const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production" && process.env.COOKIE_SECURE === "true",
  path: "/",
  maxAge: 60 * 60 * 24 * 7,
};

export async function registerAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const passwordConfirmation = String(formData.get("password_confirmation") ?? "");

  const result = await apiFetch<AuthResponse>("/register", {
    method: "POST",
    skipAuth: true,
    body: JSON.stringify({
      name,
      email,
      password,
      password_confirmation: passwordConfirmation,
    }),
  });

  if (!result.ok || !result.data?.token) {
    return {
      error: result.message ?? "Registrasi gagal. Periksa kembali data Anda.",
      fieldErrors: result.errors,
      values: { name, email },
    };
  }

  const cookieStore = await cookies();
  cookieStore.set(AUTH_COOKIE_NAME, result.data.token, COOKIE_OPTIONS);

  redirect("/posts");
}

export async function loginAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  const result = await apiFetch<AuthResponse>("/login", {
    method: "POST",
    skipAuth: true,
    body: JSON.stringify({ email, password }),
  });

  if (!result.ok || !result.data?.token) {
    return {
      error: result.message ?? "Login gagal. Periksa email dan password Anda.",
      fieldErrors: result.errors,
      values: { email },
    };
  }

  const cookieStore = await cookies();
  cookieStore.set(AUTH_COOKIE_NAME, result.data.token, COOKIE_OPTIONS);

  redirect("/posts");
}

export async function logoutAction(): Promise<void> {
  const token = await getAuthToken();

  if (token) {
    await apiFetch<{ message: string }>("/logout", {
      method: "POST",
      token,
    });
  }

  const cookieStore = await cookies();
  cookieStore.delete(AUTH_COOKIE_NAME);

  redirect("/login");
}
