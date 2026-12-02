import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { Navbar } from "@/components/Navbar";
import { getCurrentUser } from "@/lib/api";

export default async function ProtectedLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen flex flex-col bg-base-200">
      <Navbar user={user} />
      <main className="container mx-auto max-w-5xl px-4 py-8 flex-1 w-full">
        {children}
      </main>
      <footer className="footer footer-center p-4 bg-base-100 border-t border-base-300 text-xs text-base-content/60">
        <p>
          Garuda Post Hub — Technical Test PT Garuda Cyber Indonesia (Laravel
          Sanctum API + Next.js App Router + DaisyUI)
        </p>
      </footer>
    </div>
  );
}
