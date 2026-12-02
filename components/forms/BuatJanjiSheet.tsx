"use client";

import { useState } from "react";
import { ELDER, TODAY } from "@/lib/data";
import { bloodPressureAlert, toDotTime } from "@/lib/health";
import type { AppState } from "@/lib/useAppState";
import Sheet from "../Sheet";

const ESCORT_PENDAMPING = "__pendamping__";

export default function BuatJanjiSheet({ app }: { app: AppState }) {
  const alert = bloodPressureAlert(app.bloodPressure);
  const [place, setPlace] = useState(ELDER.usualPlaces[1]);
  const [date, setDate] = useState("2026-12-07");
  const [time, setTime] = useState("09:00");
  const [purpose, setPurpose] = useState(
    alert ? `Tensi di atas batas ${alert.days} hari berturut-turut, rata-rata ${alert.systolic}/${alert.diastolic}.` : "",
  );
  const [escort, setEscort] = useState<string>("");
  const [tried, setTried] = useState(false);

  const day = Number(date.slice(8, 10));
  const inDecember = date.startsWith("2026-12-") && day > TODAY.day && day <= 31;
  const errors = {
    place: place.trim().length < 3 ? "Isi nama faskes atau dokter" : null,
    date: !inDecember ? `Pilih tanggal ${TODAY.day + 1}–31 Desember 2026 (prototipe hanya 1 bulan)` : null,
    time: !time ? "Isi jam" : null,
  };
  const valid = Object.values(errors).every((e) => e === null);
  const show = (k: keyof typeof errors) => (tried ? errors[k] : null);

  const escortOptions = [
    { value: "", label: "Belum ditentukan" },
    ...app.members.map((m) => ({ value: m.name, label: m.name })),
    { value: ESCORT_PENDAMPING, label: "Pesan pendamping" },
  ];

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setTried(true);
    if (!valid) return;
    const wantsCompanion = escort === ESCORT_PENDAMPING;
    app.addAppointment(
      {
        day,
        time: toDotTime(time),
        place: place.trim(),
        purpose: purpose.trim() || "Kontrol",
        escort: wantsCompanion || escort === "" ? undefined : escort,
      },
      wantsCompanion,
    );
  }

  return (
    <Sheet title="Buat janji kontrol" onClose={app.closeSheet}>
      <form className="col gap-16" onSubmit={submit} noValidate>
        <div className="field">
          <label htmlFor="jj-place">Faskes / dokter</label>
          <input id="jj-place" className="input" value={place} onChange={(e) => setPlace(e.target.value)} aria-invalid={!!show("place")} />
          <div className="segmented">
            {ELDER.usualPlaces.map((p) => (
              <button type="button" key={p} className="seg" style={{ flex: "none", fontSize: 12 }} aria-pressed={place === p} onClick={() => setPlace(p)}>
                {p.split(" · ")[0]}
              </button>
            ))}
          </div>
          {show("place") && <span className="error">{show("place")}</span>}
        </div>

        <div className="pair">
          <div className="field">
            <label htmlFor="jj-date">Tanggal</label>
            <input id="jj-date" className="input" type="date" min="2026-12-03" max="2026-12-31" value={date} onChange={(e) => setDate(e.target.value)} aria-invalid={!!show("date")} />
          </div>
          <div className="field">
            <label htmlFor="jj-time">Jam</label>
            <input id="jj-time" className="input" type="time" value={time} onChange={(e) => setTime(e.target.value)} aria-invalid={!!show("time")} />
          </div>
        </div>
        {(show("date") || show("time")) && <span className="error">{show("date") ?? show("time")}</span>}

        <div className="field">
          <label htmlFor="jj-purpose">Keperluan / keluhan</label>
          <textarea id="jj-purpose" className="input" placeholder="mis. kontrol rutin, keluhan pusing" value={purpose} onChange={(e) => setPurpose(e.target.value)} />
          {alert && <span className="hint">Diisi otomatis dari catatan tensi. Ringkasan tensi bisa ditunjukkan ke dokter.</span>}
        </div>

        <div className="field">
          <span className="field-label" id="jj-escort">Siapa yang mengantar?</span>
          <div className="segmented" role="radiogroup" aria-labelledby="jj-escort">
            {escortOptions.map((o) => (
              <button type="button" role="radio" key={o.value} className="seg" style={{ flex: "1 1 40%" }} aria-checked={escort === o.value} onClick={() => setEscort(o.value)}>
                {o.label}
              </button>
            ))}
          </div>
        </div>

        <span className="hint">
          Janji ini dicatat di kalender keluarga. Tetap konfirmasi jadwal ke faskes lewat telepon atau aplikasi faskes.
        </span>
        <button type="submit" className="btn btn-primary" style={{ minHeight: 52, fontSize: 16 }}>
          {escort === ESCORT_PENDAMPING ? "Simpan & pilih pendamping" : "Simpan jadwal kontrol"}
        </button>
      </form>
    </Sheet>
  );
}
