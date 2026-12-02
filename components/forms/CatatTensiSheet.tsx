"use client";

import { useState } from "react";
import { BP_LIMIT } from "@/lib/data";
import { isAboveLimit, isCrisis } from "@/lib/health";
import type { AppState } from "@/lib/useAppState";
import Sheet from "../Sheet";

export default function CatatTensiSheet({ app }: { app: AppState }) {
  const [sys, setSys] = useState("");
  const [dia, setDia] = useState("");
  const [tried, setTried] = useState(false);

  const s = Number(sys);
  const d = Number(dia);
  const filled = sys !== "" && dia !== "";
  const inRange = s >= 70 && s <= 260 && d >= 40 && d <= 160;
  const error = !filled
    ? "Isi kedua angka tensi"
    : !inRange
      ? "Angka di luar rentang wajar. Periksa lagi hasil alat tensi"
      : s <= d
        ? "Angka atas (sistolik) harus lebih besar dari angka bawah"
        : null;

  const reading = { systolic: s, diastolic: d };
  const status = !filled || error ? null : isCrisis(reading) ? "crisis" : isAboveLimit(reading) ? "high" : "ok";

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setTried(true);
    if (error) return;
    app.recordBloodPressure(s, d);
  }

  return (
    <Sheet title="Catat tensi hari ini" onClose={app.closeSheet}>
      <form className="col gap-16" onSubmit={submit} noValidate>
        <div className="pair">
          <div className="field">
            <label htmlFor="bp-sys">Atas (sistolik)</label>
            <input id="bp-sys" className="input bp-big" type="number" inputMode="numeric" placeholder="120" value={sys} onChange={(e) => setSys(e.target.value)} aria-invalid={tried && !!error} />
          </div>
          <div className="field">
            <label htmlFor="bp-dia">Bawah (diastolik)</label>
            <input id="bp-dia" className="input bp-big" type="number" inputMode="numeric" placeholder="80" value={dia} onChange={(e) => setDia(e.target.value)} aria-invalid={tried && !!error} />
          </div>
        </div>
        <span className="hint">Satuan mmHg. Batas dari dokter: {BP_LIMIT.systolic}/{BP_LIMIT.diastolic}.</span>

        {tried && error && <span className="error" role="alert">{error}</span>}

        {status === "ok" && (
          <div className="card" style={{ background: "var(--green-100)", fontSize: 14, fontWeight: 600, color: "var(--green-900)" }}>
            Dalam batas yang ditetapkan dokter.
          </div>
        )}
        {status === "high" && (
          <div className="card" style={{ background: "var(--amber-bg)", fontSize: 14, lineHeight: 1.5, color: "var(--amber-ink)" }}>
            <b>Di atas batas dokter.</b> Ukur ulang setelah istirahat 5 menit. Kalau tetap tinggi beberapa hari, buat janji ke dokter.
          </div>
        )}
        {status === "crisis" && (
          <div className="card" role="alert" style={{ background: "var(--red-bg)", fontSize: 14, lineHeight: 1.5, color: "var(--red)" }}>
            <b>Tensi sangat tinggi.</b> Segera hubungi dokter. Kalau disertai nyeri dada, sesak, sakit kepala hebat, atau lemas sebelah badan, segera ke IGD atau hubungi 119.
          </div>
        )}

        <button type="submit" className="btn btn-primary" style={{ minHeight: 52, fontSize: 16 }}>Simpan</button>
      </form>
    </Sheet>
  );
}
