"use client";

import { useEffect, useRef } from "react";
import { CloseIcon } from "./Icons";

/** Bottom sheet sederhana di dalam bingkai HP. Esc / klik latar untuk menutup. */
export default function Sheet({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeRef.current();
    window.addEventListener("keydown", onKey);
    // Fokus ke isian pertama sekali saat sheet dibuka.
    ref.current?.querySelector<HTMLElement>(".sheet-body input, .sheet-body textarea")?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div
        ref={ref}
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sheet-grip" aria-hidden="true" />
        <div className="sheet-head">
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800 }}>{title}</h2>
          <button className="btn btn-round btn-ghost" aria-label="Tutup" onClick={onClose} style={{ color: "var(--ink)" }}>
            <CloseIcon size={18} />
          </button>
        </div>
        <div className="sheet-body">{children}</div>
      </div>
    </div>
  );
}
