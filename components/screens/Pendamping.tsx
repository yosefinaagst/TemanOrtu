"use client";

import { useState } from "react";
import { TODAY, companions } from "@/lib/data";
import { rupiah, shortDate } from "@/lib/health";
import type { Companion } from "@/lib/types";
import type { AppState } from "@/lib/useAppState";
import { CheckIcon, ChevronIcon } from "../Icons";
import Sheet from "../Sheet";

export default function Pendamping({ app }: { app: AppState }) {
  const [picked, setPicked] = useState<Companion | null>(null);
  const [hours, setHours] = useState(3);
  const [note, setNote] = useState("");

  // Janji yang akan datang dan belum punya pendamping berbayar.
  const upcoming = app.appointments.filter((a) => a.day > TODAY.day && !a.bookingId);
  const target = upcoming.find((a) => a.id === app.escortFor) ?? upcoming[0] ?? null;

  function openBooking(c: Companion) {
    setPicked(c);
    setHours(3);
    setNote("");
  }

  return (
    <div className="scroll">
      <header className="row gap-12">
        <button className="btn btn-round btn-ghost" aria-label="Kembali" style={{ color: "var(--ink)" }} onClick={() => app.go(app.returnTo)}>
          <ChevronIcon dir="left" size={20} />
        </button>
        <h1 className="h1">Pesan pendamping</h1>
      </header>

      <section className="col gap-10">
        <span className="section-title">Untuk jadwal</span>
        {upcoming.length === 0 ? (
          <div className="card col gap-8">
            <span style={{ fontSize: 14 }}>Belum ada jadwal kontrol yang perlu pendamping.</span>
            <button className="btn btn-outline" onClick={() => app.openSheet("janji")}>Buat janji dulu</button>
          </div>
        ) : (
          <div className="col gap-8" role="radiogroup" aria-label="Pilih jadwal kontrol">
            {upcoming.map((a) => {
              const active = target?.id === a.id;
              return (
                <button
                  key={a.id}
                  role="radio"
                  aria-checked={active}
                  className="card row gap-12"
                  style={{ textAlign: "left", color: "var(--ink)", border: active ? "2px solid var(--green-700)" : "1.5px solid var(--line)", background: active ? "var(--green-100)" : "#fff" }}
                  onClick={() => app.setEscortFor(a.id)}
                >
                  <span className="col" style={{ flex: 1, gap: 2 }}>
                    <span style={{ fontSize: 14, fontWeight: 700 }}>{shortDate(a.day, a.time)}</span>
                    <span className="small muted">{a.place}</span>
                    {a.escort && <span className="small" style={{ color: "var(--green-700)", fontWeight: 600 }}>Saat ini: diantar {a.escort}</span>}
                  </span>
                  {active && <CheckIcon size={20} color="var(--green-700)" strokeWidth={2.4} />}
                </button>
              );
            })}
          </div>
        )}
      </section>

      <section className="col gap-10">
        <div className="row between">
          <span className="section-title">Pendamping di sekitar Ibu</span>
          <span className="small muted">Solo &amp; sekitarnya</span>
        </div>
        {companions.map((c) => (
          <div key={c.id} className="card col gap-10">
            <div className="row gap-12">
              <div className="avatar" style={{ width: 52, height: 52, background: c.color, color: "var(--green-900)", fontSize: 18 }}>{c.initial}</div>
              <div className="col" style={{ flex: 1, gap: 2 }}>
                <span style={{ fontSize: 16, fontWeight: 700 }}>{c.name}, {c.age}</span>
                <span className="small muted">
                  <span className="stars">★ {c.rating.toLocaleString("id-ID")}</span> ({c.reviews} ulasan) · {c.experienceYears} th pengalaman
                </span>
                <span className="small" style={{ color: "var(--green-700)", fontWeight: 600 }}>✓ KTP, SKCK &amp; sertifikat caregiver terverifikasi</span>
              </div>
            </div>
            <div className="row gap-8" style={{ flexWrap: "wrap" }}>
              {c.skills.map((s) => (
                <span key={s} className="chip chip-green" style={{ fontWeight: 600 }}>{s}</span>
              ))}
            </div>
            <div className="row between">
              <span style={{ fontSize: 15, fontWeight: 800 }}>{rupiah(c.pricePerHour)}<span className="muted" style={{ fontSize: 12, fontWeight: 500 }}> /jam</span></span>
              <button className="btn btn-primary" disabled={!target} style={!target ? { opacity: 0.5 } : undefined} onClick={() => openBooking(c)}>
                Pilih
              </button>
            </div>
          </div>
        ))}
        <span className="small muted" style={{ lineHeight: 1.5 }}>
          Pendamping menemani dan membantu aktivitas, bukan memberi tindakan medis. Nama dan tarif di atas adalah data contoh.
        </span>
      </section>

      {picked && target && (
        <Sheet title="Konfirmasi pesanan" onClose={() => setPicked(null)}>
          <div className="card col gap-4">
            <span style={{ fontSize: 15, fontWeight: 700 }}>{picked.name}</span>
            <span className="small muted">{shortDate(target.day, target.time)} · {target.place}</span>
          </div>

          <div className="field">
            <span className="field-label" id="pd-hours">Durasi pendampingan</span>
            <div className="stepper" role="group" aria-labelledby="pd-hours">
              <button type="button" aria-label="Kurangi jam" onClick={() => setHours((h) => Math.max(2, h - 1))}>−</button>
              <span style={{ fontSize: 20, fontWeight: 800, minWidth: 72, textAlign: "center" }} aria-live="polite">{hours} jam</span>
              <button type="button" aria-label="Tambah jam" onClick={() => setHours((h) => Math.min(8, h + 1))}>+</button>
            </div>
            <span className="hint">Minimal 2 jam. Termasuk perjalanan pergi-pulang dan antre.</span>
          </div>

          <div className="field">
            <label htmlFor="pd-note">Catatan untuk pendamping</label>
            <textarea id="pd-note" className="input" placeholder="mis. Ibu memakai tongkat, bawa buku kontrol & obat" value={note} onChange={(e) => setNote(e.target.value)} />
          </div>

          <div className="card row between">
            <span className="muted" style={{ fontSize: 14 }}>{hours} × {rupiah(picked.pricePerHour)}</span>
            <span style={{ fontSize: 20, fontWeight: 800 }}>{rupiah(hours * picked.pricePerHour)}</span>
          </div>
          <span className="hint">Pembayaran dilakukan setelah pendamping mengonfirmasi. Laporan kunjungan dikirim ke semua anggota keluarga.</span>
          <button
            className="btn btn-primary"
            style={{ minHeight: 52, fontSize: 16 }}
            onClick={() => {
              app.bookCompanion(picked.id, target.id, hours, note.trim() || undefined);
              setPicked(null);
            }}
          >
            Pesan {picked.name}
          </button>
        </Sheet>
      )}
    </div>
  );
}
