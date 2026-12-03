"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { registerAction } from "@/actions/auth";
import type { ActionState } from "@/types/api";

const initialState: ActionState = {};

export function RegisterForm() {
  const [state, formAction, isPending] = useActionState(
    registerAction,
    initialState,
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  return (
    <div className="card bg-base-100 shadow-lg border border-base-300 w-full max-w-md">
      <div className="card-body gap-4">
        <div className="text-center space-y-1">
          <div className="badge badge-primary badge-outline">
            PT Garuda Cyber Indonesia
          </div>
          <h1 className="text-2xl font-bold">Sign Up</h1>
          <p className="text-sm text-base-content/70">
            Buat akun baru untuk mulai menulis dan mengelola post.
          </p>
        </div>

        {state.error && (
          <div role="alert" className="alert alert-error alert-soft text-sm">
            <span>{state.error}</span>
          </div>
        )}

        <form action={formAction} className="space-y-3">
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Nama Lengkap</legend>
            <input
              type="text"
              name="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Contoh: Fathur Rangga"
              className={`input w-full ${state.fieldErrors?.name ? "input-error" : ""}`}
              required
              autoComplete="name"
            />
            {state.fieldErrors?.name && (
              <p className="label text-error text-xs">
                {state.fieldErrors.name[0]}
              </p>
            )}
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">Email</legend>
            <input
              type="email"
              name="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="nama@email.com"
              className={`input w-full ${state.fieldErrors?.email ? "input-error" : ""}`}
              required
              autoComplete="email"
            />
            {state.fieldErrors?.email && (
              <p className="label text-error text-xs">
                {state.fieldErrors.email[0]}
              </p>
            )}
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">Password</legend>
            <input
              type="password"
              name="password"
              placeholder="Minimal 8 karakter"
              className={`input w-full ${state.fieldErrors?.password ? "input-error" : ""}`}
              required
              minLength={8}
              autoComplete="new-password"
            />
            {state.fieldErrors?.password && (
              <p className="label text-error text-xs">
                {state.fieldErrors.password[0]}
              </p>
            )}
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">Konfirmasi Password</legend>
            <input
              type="password"
              name="password_confirmation"
              placeholder="Ulangi password"
              className="input w-full"
              required
              minLength={8}
              autoComplete="new-password"
            />
          </fieldset>

          <button
            type="submit"
            disabled={isPending}
            className="btn btn-primary w-full mt-2"
          >
            {isPending && (
              <span className="loading loading-spinner loading-sm" />
            )}
            {isPending ? "Mendaftarkan..." : "Sign Up"}
          </button>
        </form>

        <p className="text-center text-sm text-base-content/70">
          Sudah punya akun?{" "}
          <Link href="/login" className="link link-primary font-medium">
            Sign In di sini
          </Link>
        </p>
      </div>
    </div>
  );
}
