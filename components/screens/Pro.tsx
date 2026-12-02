import { PRICES } from "@/lib/data";
import type { AppState } from "@/lib/useAppState";
import { CloseIcon } from "../Icons";

const rows: [string, string, string][] = [
  ["Anggota keluarga", "2", "Tanpa batas"],
  ["Lansia dipantau", "1", "Hingga 3"],
  ["Grafik & saran", "7 hari", "Lengkap"],
  ["Ringkasan PDF dokter", "—", "Ya"],
  ["Pengingat obat & SOS", "Ya", "Ya"],
];

export default function Pro({ app }: { app: AppState }) {
  return (
    <div className="col no-scrollbar" style={{ flex: 1, overflowY: "auto" }}>
      <header className="col gap-12" style={{ background: "var(--green-700)", color: "#fff", padding: "16px 20px 28px", borderRadius: "0 0 32px 32px" }}>
        <div className="row between">
          <span className="chip" style={{ background: "#fff", color: "var(--green-700)", fontWeight: 800, letterSpacing: "0.08em" }}>TEMANORTU PRO</span>
          <button className="btn btn-round" style={{ background: "var(--green-900)", color: "#fff" }} aria-label="Tutup" onClick={() => app.go("keluarga")}>
            <CloseIcon size={18} strokeWidth={2.2} />
          </button>
        </div>
        <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, lineHeight: 1.25 }}>Rawat orang tua bersama seluruh keluarga</h1>
        <p style={{ margin: 0, fontSize: 14, color: "#d4eedd", lineHeight: 1.5 }}>
          Ajak kakak dan adik ikut memantau, supaya tugas merawat tidak jatuh ke satu orang.
        </p>
      </header>

      <div className="col gap-16" style={{ padding: 20, flex: 1 }}>
        <section className="card-lg" style={{ borderRadius: 20 }}>
          <div className="compare">
            <span />
            <span className="small muted" style={{ fontWeight: 700 }}>Gratis</span>
            <span className="small pro" style={{ fontWeight: 700 }}>Pro</span>
            {rows.map(([label, free, pro]) => [
              <span key={`${label}-l`}>{label}</span>,
              <span key={`${label}-f`} className={free === "—" ? "muted" : undefined}>{free}</span>,
              <span key={`${label}-p`} className="pro">{pro}</span>,
            ])}
          </div>
        </section>

        <div className="row gap-10" role="radiogroup" aria-label="Pilih paket">
          {(["bulanan", "tahunan"] as const).map((p) => (
            <button
              key={p}
              role="radio"
              aria-checked={app.plan === p}
              className={`plan-btn${app.plan === p ? " active" : ""}`}
              onClick={() => app.setPlan(p)}
            >
              <span style={{ fontSize: 13, fontWeight: 600 }}>{p === "bulanan" ? "Bulanan" : "Tahunan · hemat 17%"}</span>
              <span style={{ fontSize: 18, fontWeight: 800 }}>{PRICES[p].label}</span>
              <span className="muted" style={{ fontSize: 11 }}>{PRICES[p].note}</span>
            </button>
          ))}
        </div>

        <button className="btn btn-primary" style={{ minHeight: 56, borderRadius: 18, fontSize: 16, fontWeight: 800, marginTop: "auto" }} onClick={app.upgradeToPro}>
          Coba Pro gratis 7 hari
        </button>
        <span className="small muted" style={{ textAlign: "center", lineHeight: 1.5 }}>
          Pengingat obat dan notifikasi dosis terlewat tetap gratis selamanya. Batalkan kapan saja.
        </span>
      </div>
    </div>
  );
}
