"use client";

import { useState } from "react";
import { toDotTime } from "@/lib/health";
import type { MedRule } from "@/lib/types";
import type { AppState } from "@/lib/useAppState";
import Sheet from "../Sheet";

const DEFAULT_TIMES: Record<number, string[]> = {
  1: ["07:00"],
  2: ["07:00", "19:00"],
  3: ["07:00", "13:00", "19:00"],
};

const RULES: { value: MedRule; label: string }[] = [
  { value: "sebelum makan", label: "Sebelum makan" },
  { value: "sesudah makan", label: "Sesudah makan" },
  { value: "bebas", label: "Kapan saja" },
];

export default function TambahObatSheet({ app }: { app: AppState }) {
  const [name, setName] = useState("");
  const [dose, setDose] = useState("");
  const [times, setTimes] = useState<string[]>(DEFAULT_TIMES[1]);
  const [rule, setRule] = useState<MedRule>("sesudah makan");
  const [stock, setStock] = useState("30");
  const [tried, setTried] = useState(false);

  const stockNum = Number(stock);
  const errors = {
    name: name.trim().length < 2 ? "Isi nama obat" : null,
    dose: dose.trim() === "" ? "Isi dosis, mis. 10 mg atau 1 tablet" : null,
    times: new Set(times).size !== times.length ? "Jam minum tidak boleh sama" : null,
    stock: !Number.isInteger(stockNum) || stockNum < 0 || stockNum > 999 ? "Stok 0–999 tablet" : null,
  };
  const valid = Object.values(errors).every((e) => e === null);

  function setFrequency(n: number) {
    setTimes(DEFAULT_TIMES[n]);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setTried(true);
    if (!valid) return;
    app.addMedicine({
      name: name.trim(),
      dose: dose.trim(),
      times: [...times].sort().map(toDotTime),
      rule,
      stockLeft: stockNum,
    });
  }

  const show = (k: keyof typeof errors) => (tried ? errors[k] : null);

  return (
    <Sheet title="Tambah obat" onClose={app.closeSheet}>
      <form className="col gap-16" onSubmit={submit} noValidate>
        <div className="field">
          <label htmlFor="ob-name">Nama obat</label>
          <input id="ob-name" className="input" placeholder="mis. Simvastatin" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!show("name")} />
          {show("name") && <span className="error">{show("name")}</span>}
        </div>

        <div className="field">
          <label htmlFor="ob-dose">Dosis sekali minum</label>
          <input id="ob-dose" className="input" placeholder="mis. 10 mg atau 1 tablet" value={dose} onChange={(e) => setDose(e.target.value)} aria-invalid={!!show("dose")} />
          {show("dose") && <span className="error">{show("dose")}</span>}
        </div>

        <div className="field">
          <span className="field-label" id="ob-freq">Berapa kali sehari</span>
          <div className="segmented" role="group" aria-labelledby="ob-freq">
            {[1, 2, 3].map((n) => (
              <button type="button" key={n} className="seg" aria-pressed={times.length === n} onClick={() => setFrequency(n)}>
                {n}× sehari
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <span className="field-label">Jam minum</span>
          <div className="pair" style={times.length === 3 ? { gridTemplateColumns: "repeat(3, minmax(0, 1fr))" } : undefined}>
            {times.map((t, i) => (
              <input
                key={i}
                type="time"
                className="input"
                aria-label={`Jam minum ke-${i + 1}`}
                value={t}
                onChange={(e) => setTimes((ts) => ts.map((x, j) => (j === i ? e.target.value : x)))}
              />
            ))}
          </div>
          {show("times") && <span className="error">{show("times")}</span>}
        </div>

        <div className="field">
          <span className="field-label" id="ob-rule">Aturan minum</span>
          <div className="segmented" role="group" aria-labelledby="ob-rule">
            {RULES.map((r) => (
              <button type="button" key={r.value} className="seg" aria-pressed={rule === r.value} onClick={() => setRule(r.value)}>
                {r.label}
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <label htmlFor="ob-stock">Stok saat ini (tablet)</label>
          <input id="ob-stock" className="input" type="number" inputMode="numeric" min={0} value={stock} onChange={(e) => setStock(e.target.value)} aria-invalid={!!show("stock")} />
          {show("stock") ? (
            <span className="error">{show("stock")}</span>
          ) : (
            <span className="hint">Dipakai untuk mengingatkan sebelum obat habis.</span>
          )}
        </div>

        <span className="hint">Isi sesuai resep atau petunjuk dokter. Pengingat akan berbunyi di HP Ibu pada jam yang dipilih.</span>
        <button type="submit" className="btn btn-primary" style={{ minHeight: 52, fontSize: 16 }}>Simpan obat</button>
      </form>
    </Sheet>
  );
}
