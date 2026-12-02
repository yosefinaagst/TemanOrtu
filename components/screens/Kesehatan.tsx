import { BP_LIMIT } from "@/lib/data";
import { bloodPressureAlert, isAboveLimit, stockInfo } from "@/lib/health";
import type { BloodPressure } from "@/lib/types";
import type { AppState } from "@/lib/useAppState";

/** Grafik batang tensi sistolik sederhana, tanpa library. */
function BpChart({ bloodPressure }: { bloodPressure: BloodPressure[] }) {
  const W = 350, H = 130, top = 20, bottom = 110, min = 90, max = 200;
  const y = (v: number) => bottom - ((Math.min(Math.max(v, min), max) - min) / (max - min)) * (bottom - top);
  const step = W / bloodPressure.length;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width="100%"
      role="img"
      aria-label={`Tensi sistolik 7 hari: ${bloodPressure.map((b) => b.systolic).join(", ")}. Batas ${BP_LIMIT.systolic}.`}
    >
      <line x1="0" x2={W} y1={y(BP_LIMIT.systolic)} y2={y(BP_LIMIT.systolic)} stroke="var(--amber)" strokeWidth="1.5" strokeDasharray="5 5" />
      {bloodPressure.map((b, i) => {
        const high = isAboveLimit(b);
        const x = i * step + step / 2;
        return (
          <g key={b.day}>
            <rect x={x - 15} y={y(b.systolic)} width="30" height={bottom - y(b.systolic)} rx="8" fill={high ? "var(--amber)" : "#bfe0cb"} />
            {high && (
              <text x={x} y={y(b.systolic) - 6} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--amber-ink)">{b.systolic}</text>
            )}
            <text x={x} y={H - 4} textAnchor="middle" fontSize="11" fill={i === bloodPressure.length - 1 ? "var(--ink)" : "var(--muted)"} fontWeight={i === bloodPressure.length - 1 ? 700 : 400}>
              {b.day}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function Kesehatan({ app }: { app: AppState }) {
  const alert = bloodPressureAlert(app.bloodPressure);
  const today = app.bloodPressure[app.bloodPressure.length - 1];
  const lowStock = app.medicines
    .map((m) => ({ m, s: stockInfo(m) }))
    .sort((a, b) => a.s.daysLeft - b.s.daysLeft)[0];
  const tipMed = app.medicines.find((m) => m.rule !== "bebas");

  return (
    <div className="scroll">
      <div className="row between">
        <h1 className="h1">Kesehatan Ibu</h1>
        <button className="btn btn-ghost" style={{ borderRadius: 22 }} onClick={() => app.openSheet("tensi")}>
          + Catat tensi
        </button>
      </div>

      <section className="card-lg col gap-10">
        <div className="row between" style={{ alignItems: "baseline" }}>
          <span style={{ fontSize: 14, fontWeight: 700 }}>Tekanan darah · 7 hari</span>
          <span className="small muted">batas dokter {BP_LIMIT.systolic}/{BP_LIMIT.diastolic}</span>
        </div>
        <BpChart bloodPressure={app.bloodPressure} />
        <span className="small muted">Hari ini: <b style={{ color: isAboveLimit(today) ? "var(--amber-ink)" : "var(--green-700)" }}>{today.systolic}/{today.diastolic}</b> mmHg</span>
      </section>

      {alert && (
        <section className="col gap-10" style={{ background: "var(--amber-bg)", borderRadius: 20, padding: 16 }}>
          <span className="eyebrow" style={{ color: "var(--amber-ink)" }}>SARAN KE DOKTER</span>
          <span style={{ fontSize: 16, fontWeight: 700, lineHeight: 1.35 }}>
            Tensi Ibu di atas batas {alert.days} hari berturut-turut
          </span>
          <span className="muted" style={{ fontSize: 13, lineHeight: 1.5 }}>
            Rata-rata {alert.systolic}/{alert.diastolic}, padahal batas dari dokter {BP_LIMIT.systolic}/{BP_LIMIT.diastolic}.
            Sebaiknya konsultasikan sebelum jadwal kontrol 19 Des.
          </span>
          <div className="row gap-8">
            <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => app.openSheet("janji")}>Buat janji</button>
            <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => app.openCompanions(null, "kesehatan")}>Pesan pendamping</button>
          </div>
        </section>
      )}

      {tipMed && (
        <section className="card-lg col gap-4" style={{ borderRadius: 20 }}>
          <span className="eyebrow" style={{ color: "var(--green-700)" }}>TIPS MINUM OBAT</span>
          <span style={{ fontSize: 15, fontWeight: 700 }}>{tipMed.name} diminum {tipMed.rule}</span>
          <span className="muted" style={{ fontSize: 13, lineHeight: 1.5 }}>
            {tipMed.rule === "sesudah makan"
              ? `Sesuai resep. Ingatkan Ibu makan dulu sebelum pukul ${tipMed.times.at(-1)} supaya obat tidak tertunda.`
              : `Sesuai resep. Minum dulu, lalu makan sesuai jeda yang dianjurkan dokter.`}
          </span>
        </section>
      )}

      <div className="row gap-10">
        <div className="card-lg col gap-4" style={{ flex: 1, borderRadius: 20 }}>
          <span className="small muted">Kepatuhan minggu ini</span>
          <span style={{ fontSize: 26, fontWeight: 800, color: "var(--green-700)" }}>90%</span>
          <span className="small muted">19 dari 21 dosis</span>
        </div>
        <div className="card-lg col gap-4" style={{ flex: 1, borderRadius: 20 }}>
          <span className="small muted">Stok {lowStock?.m.name ?? "obat"}</span>
          <span style={{ fontSize: 26, fontWeight: 800, color: lowStock?.s.low ? "var(--red)" : "var(--green-700)" }}>
            {lowStock ? `${lowStock.s.daysLeft} hari` : "—"}
          </span>
          <span className="small muted">{lowStock ? `Tebus sebelum ${lowStock.s.label}` : "Belum ada obat"}</span>
        </div>
      </div>

      <button
        className="btn"
        style={{ minHeight: 52, borderRadius: 16, border: "1.5px dashed var(--green-300)", background: "#fff", color: "var(--green-700)" }}
        onClick={() => (app.isPro ? app.showToast("Ringkasan PDF diunduh (demo)") : app.go("pro"))}
      >
        Unduh ringkasan untuk dokter (PDF){app.isPro ? "" : " · Pro"}
      </button>

      <div className="col gap-4" style={{ padding: "0 4px" }}>
        <span className="small muted" style={{ lineHeight: 1.5 }}>
          Saran disusun dari resep dan catatan yang Anda masukkan, bukan diagnosis. Jangan mengubah dosis tanpa dokter.
        </span>
        <span className="small" style={{ color: "var(--red)", fontWeight: 600, lineHeight: 1.5 }}>
          Nyeri dada, sesak, atau lemas tiba-tiba? Segera ke IGD atau hubungi 119.
        </span>
      </div>
    </div>
  );
}
