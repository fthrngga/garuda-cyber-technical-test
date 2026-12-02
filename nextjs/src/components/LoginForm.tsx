"use client";

import Link from "next/link";
import { useActionState, useRef } from "react";
import { loginAction } from "@/actions/auth";
import type { ActionState } from "@/types/api";

const initialState: ActionState = {};

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialState,
  );
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  function fillDemoAccount() {
    if (emailRef.current) {
      emailRef.current.value = "fathur@garudacyber.test";
    }
    if (passwordRef.current) {
      passwordRef.current.value = "password123";
    }
  }

  return (
    <div className="card bg-base-100 shadow-lg border border-base-300 w-full max-w-md">
      <div className="card-body gap-4">
        <div className="text-center space-y-1">
          <div className="badge badge-primary badge-outline">
            PT Garuda Cyber Indonesia
          </div>
          <h1 className="text-2xl font-bold">Sign In</h1>
          <p className="text-sm text-base-content/70">
            Masuk untuk mengelola dan membaca post.
          </p>
        </div>

        {state.error && (
          <div role="alert" className="alert alert-error alert-soft text-sm">
            <span>{state.error}</span>
          </div>
        )}

        <form action={formAction} className="space-y-3">
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Email</legend>
            <input
              ref={emailRef}
              type="email"
              name="email"
              defaultValue={state.values?.email ?? ""}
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
              ref={passwordRef}
              type="password"
              name="password"
              placeholder="Masukkan password"
              className={`input w-full ${state.fieldErrors?.password ? "input-error" : ""}`}
              required
              autoComplete="current-password"
            />
            {state.fieldErrors?.password && (
              <p className="label text-error text-xs">
                {state.fieldErrors.password[0]}
              </p>
            )}
          </fieldset>

          <button
            type="submit"
            disabled={isPending}
            className="btn btn-primary w-full mt-2"
          >
            {isPending && (
              <span className="loading loading-spinner loading-sm" />
            )}
            {isPending ? "Memproses..." : "Sign In"}
          </button>
        </form>

        <div className="divider text-xs text-base-content/50 my-0">
          Akun Demo Seeder
        </div>

        <button
          type="button"
          onClick={fillDemoAccount}
          className="btn btn-ghost btn-sm border border-base-300"
        >
          Isi Akun Demo (fathur@garudacyber.test)
        </button>

        <p className="text-center text-sm text-base-content/70">
          Belum punya akun?{" "}
          <Link href="/register" className="link link-primary font-medium">
            Sign Up di sini
          </Link>
        </p>
      </div>
    </div>
  );
}
