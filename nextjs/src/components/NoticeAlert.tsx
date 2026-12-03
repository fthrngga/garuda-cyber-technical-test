"use client";

import { useEffect, useState } from "react";

interface NoticeAlertProps {
  message: string;
}

export function NoticeAlert({ message }: NoticeAlertProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.has("notice")) {
      url.searchParams.delete("notice");
      const nextUrl =
        url.pathname +
        (url.searchParams.toString() ? `?${url.searchParams.toString()}` : "");
      window.history.replaceState(null, "", nextUrl);
    }
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <div
      role="alert"
      className="alert alert-success alert-soft text-sm flex items-center justify-between"
    >
      <span>{message}</span>
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Tutup notifikasi"
        className="btn btn-ghost btn-xs"
      >
        ✕
      </button>
    </div>
  );
}
