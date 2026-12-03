import type { Metadata } from "next";
import Link from "next/link";
import { PostForm } from "@/components/PostForm";

export const metadata: Metadata = {
  title: "Buat Post Baru | Garuda Post Hub",
};

export default function CreatePostPage() {
  return (
    <div className="space-y-4 max-w-3xl mx-auto">
      <div className="breadcrumbs text-sm">
        <ul>
          <li>
            <Link href="/posts">Semua Post</Link>
          </li>
          <li>Buat Post Baru</li>
        </ul>
      </div>

      <PostForm mode="create" />
    </div>
  );
}
