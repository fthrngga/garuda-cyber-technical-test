import { cookies } from "next/headers";
import type { ProfileResponse, User } from "@/types/api";

export const AUTH_COOKIE_NAME = "garuda_token";

export interface ApiResult<T> {
  ok: boolean;
  status: number;
  data: T | null;
  message?: string;
  errors?: Record<string, string[]>;
}

function getApiBaseUrl(): string {
  const raw =
    process.env.API_INTERNAL_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "http://127.0.0.1:8000/api";

  return raw.replace(/\/+$/, "");
}

export async function getAuthToken(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(AUTH_COOKIE_NAME)?.value;
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit & { token?: string; skipAuth?: boolean } = {},
): Promise<ApiResult<T>> {
  const { token, skipAuth = false, headers: customHeaders, ...rest } = options;

  const resolvedToken = skipAuth ? undefined : (token ?? (await getAuthToken()));
  const headers = new Headers(customHeaders);
  headers.set("Accept", "application/json");

  if (rest.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  if (resolvedToken) {
    headers.set("Authorization", `Bearer ${resolvedToken}`);
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  try {
    const response = await fetch(`${getApiBaseUrl()}${normalizedPath}`, {
      ...rest,
      headers,
      cache: "no-store",
    });

    const contentType = response.headers.get("content-type") ?? "";
    const payload = contentType.includes("application/json")
      ? ((await response.json()) as Record<string, unknown>)
      : null;

    if (!response.ok) {
      return {
        ok: false,
        status: response.status,
        data: null,
        message:
          typeof payload?.message === "string"
            ? payload.message
            : "Terjadi kesalahan saat memproses permintaan.",
        errors:
          payload?.errors && typeof payload.errors === "object"
            ? (payload.errors as Record<string, string[]>)
            : undefined,
      };
    }

    return {
      ok: true,
      status: response.status,
      data: payload as T,
      message:
        typeof payload?.message === "string" ? payload.message : undefined,
    };
  } catch {
    return {
      ok: false,
      status: 503,
      data: null,
      message:
        "Tidak dapat terhubung ke server Laravel API. Pastikan backend sedang berjalan.",
    };
  }
}

export async function getCurrentUser(): Promise<User | null> {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  const result = await apiFetch<ProfileResponse>("/me", { token });

  if (!result.ok || !result.data?.data) {
    return null;
  }

  return result.data.data;
}
