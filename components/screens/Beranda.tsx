import { ELDER } from "@/lib/data";
import { bloodPressureAlert, doseProgress } from "@/lib/health";
import type { AppState } from "@/lib/useAppState";
import { AlertIcon, BellIcon, CheckIcon, ClockIcon } from "../Icons";

const week = [
  { name: "Sen", day: 30, dot: "var(--green-500)" },
  { name: "Sel", day: 1, dot: "var(--amber)" },
  { name: "Rab", day: 2, today: true },
  { name: "Kam", day: 3, dot: "var(--line)" },
  { name: "Jum", day: 4, dot: "var(--line)" },
  { name: "Sab", day: 5, dot: "var(--line)" },
];

export default function Beranda({ app }: { app: AppState }) {
  const progress = doseProgress(app.doses);
  const alert = bloodPressureAlert(app.bloodPressure);
  const medicines = app.medicines;
  const circumference = 2 * Math.PI * 50;
  const next = app.nextDose ? medicines.find((m) => m.id === app.nextDose!.medicineId) : null;

  return (
    <div className="scroll">
      <header className="row between">
        <div className="row gap-12">
          <div className="avatar" style={{ background: "var(--green-100)", color: "var(--green-700)" }}>{ELDER.initial}</div>
          <div className="col">
            <span className="muted" style={{ fontSize: 13 }}>Memantau</span>
            <span style={{ fontSize: 17, fontWeight: 700 }}>{ELDER.name}, {ELDER.age} th</span>
          </div>
        </div>
        <button className="btn btn-ghost btn-round" aria-label="Notifikasi" style={{ color: "var(--ink)" }}>
          <BellIcon size={20} />
        </button>
      </header>

      <div className="row between">
        <span className="section-title">Desember 2026</span>
        <button className="link" onClick={() => app.go("kalender")}>Lihat kalender</button>
      </div>
      <div className="week">
        {week.map((wd) => {
          const d = { ...wd, kontrol: wd.day < 30 && app.appointments.some((a) => a.day === wd.day) };
          return (
          <button
            key={d.day}
            className={`week-day${d.today ? " today" : ""}${d.kontrol ? " kontrol" : ""}`}
            onClick={() => { app.setSelectedDay(d.day > 20 ? 2 : d.day); app.go("kalender"); }}
          >
            <span style={{ fontSize: 11, opacity: d.today ? 1 : 0.75 }}>{d.name}</span>
            <span style={{ fontSize: 15, fontWeight: d.today ? 700 : 600 }}>{d.day}</span>
            {d.kontrol ? (
              <span style={{ fontSize: 9, fontWeight: 700, color: "var(--green-700)" }}>KONTROL</span>
            ) : (
              <span className="dot" style={{ background: d.today ? "#fff" : d.dot }} />
            )}
          </button>
          );
        })}
      </div>

      <section className="card-lg row" style={{ padding: 20, gap: 20 }}>
        <div style={{ position: "relative", width: 120, height: 120, flexShrink: 0 }}>
          <svg width="120" height="120" viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r="50" fill="none" stroke="var(--green-100)" strokeWidth="12" />
            <circle
              cx="60" cy="60" r="50" fill="none" stroke="var(--green-500)" strokeWidth="12" strokeLinecap="round"
              strokeDasharray={`${progress.ratio * circumference} ${circumference}`}
              transform="rotate(-90 60 60)" style={{ transition: "stroke-dasharray 0.4s" }}
            />
          </svg>
          <div className="col" style={{ position: "absolute", inset: 0, alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 28, fontWeight: 800 }}>{progress.taken}/{progress.total}</span>
            <span className="muted" style={{ fontSize: 11 }}>dosis</span>
          </div>
        </div>
        <div className="col gap-4">
          <span className="muted" style={{ fontSize: 13 }}>Hari ini</span>
          <span style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.3 }}>
            {progress.taken === progress.total
              ? "Semua obat hari ini sudah diminum"
              : `Ibu sudah minum ${progress.taken} dari ${progress.total} obat`}
          </span>
          {next && app.nextDose && (
            <span style={{ fontSize: 13, color: "var(--green-700)", fontWeight: 600 }}>
              Berikutnya {app.nextDose.time} · {next.name}
            </span>
          )}
        </div>
      </section>

      <section className="col gap-10">
        <span className="section-title">Jadwal obat hari ini</span>
        {app.doses.map((dose) => {
          const med = medicines.find((m) => m.id === dose.medicineId)!;
          const taken = dose.status === "diminum";
          const detail = [dose.time, med.rule !== "bebas" ? med.rule : null, taken ? `diminum ${dose.takenAt} oleh ${dose.takenBy}` : "menunggu"]
            .filter(Boolean)
            .join(" · ");
          return (
            <div key={dose.id} className="card row gap-12" style={taken ? undefined : { border: "1.5px solid var(--green-200)" }}>
              <div className="icon-tile" style={taken ? undefined : { background: "var(--bg)", color: "var(--muted)" }}>
                {taken ? <CheckIcon size={20} strokeWidth={2.2} /> : <ClockIcon size={20} />}
              </div>
              <div className="col" style={{ flex: 1, gap: 2 }}>
                <span style={{ fontSize: 15, fontWeight: 600 }}>{med.name} {med.dose}</span>
                <span className="small muted">{detail}</span>
              </div>
            </div>
          );
        })}
        <div className="row between">
          <button className="link" onClick={() => app.openSheet("obat")}>+ Tambah obat</button>
          <button className="link" onClick={() => app.go("lansia")}>Lihat tampilan di HP Ibu →</button>
        </div>
      </section>

      {alert && (
        <button className="alert-card" onClick={() => app.go("kesehatan")}>
          <span style={{ color: "#b45309", display: "flex", marginTop: 2 }}><AlertIcon size={22} /></span>
          <span className="col gap-4">
            <span style={{ fontSize: 14, fontWeight: 700, color: "var(--amber-ink)" }}>
              Tensi Ibu tinggi {alert.days} hari berturut-turut
            </span>
            <span className="muted" style={{ fontSize: 13, lineHeight: 1.4 }}>
              Rata-rata {alert.systolic}/{alert.diastolic}. Disarankan konsultasi ke dokter. Lihat saran →
            </span>
          </span>
        </button>
      )}

      <div className="card row between">
        <div className="row gap-10">
          <div className="row">
            {app.members.slice(0, 3).map((m, i) => (
              <div key={m.id} className="avatar" style={{ width: 32, height: 32, fontSize: 12, background: m.color, color: i === 0 ? "#fff" : "var(--ink)", border: "2px solid #fff", marginLeft: i ? -8 : 0 }}>
                {m.initial}
              </div>
            ))}
          </div>
          <span className="muted" style={{ fontSize: 13 }}>{app.members.length} anggota ikut memantau</span>
        </div>
        <button className="link" onClick={() => app.go("keluarga")}>+ Undang</button>
      </div>
    </div>
  );
}
