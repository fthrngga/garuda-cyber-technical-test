import Link from "next/link";
import { logoutAction } from "@/actions/auth";
import { getInitials } from "@/lib/format";
import type { User } from "@/types/api";

interface NavbarProps {
  user: User;
}

export function Navbar({ user }: NavbarProps) {
  return (
    <header className="navbar bg-base-100 border-b border-base-300 sticky top-0 z-30 px-4 sm:px-8">
      <div className="container mx-auto max-w-5xl flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/posts"
            className="text-lg sm:text-xl font-bold tracking-tight flex items-center gap-2"
          >
            <span className="badge badge-primary badge-md font-bold">GP</span>
            <span>Garuda Post Hub</span>
          </Link>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link href="/posts/create" className="btn btn-primary btn-sm">
            + Buat Post
          </Link>

          <div
            className="flex items-center gap-2 px-2 py-1 rounded-box bg-base-200"
            title={`${user.name} (${user.email})`}
          >
            <div className="avatar avatar-placeholder">
              <div className="bg-neutral text-neutral-content w-8 rounded-full">
                <span className="text-xs font-semibold">
                  {getInitials(user.name)}
                </span>
              </div>
            </div>
            <div className="hidden sm:block leading-tight pr-1">
              <p className="text-xs font-semibold">{user.name}</p>
              <p className="text-[11px] text-base-content/60">{user.email}</p>
            </div>
          </div>

          <form action={logoutAction}>
            <button type="submit" className="btn btn-outline btn-error btn-sm">
              Sign Out
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
