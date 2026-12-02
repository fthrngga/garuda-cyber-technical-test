import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { getCurrentUser } from "@/lib/api";

export default async function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await getCurrentUser();

  if (user) {
    redirect("/posts");
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-base-200">
      {children}
      <footer className="mt-6 text-xs text-base-content/50 text-center">
        Garuda Post Hub — Laravel REST API &amp; Next.js App Router (DaisyUI)
      </footer>
    </div>
  );
}
