import {
  DAYS_IN_MONTH,
  DEC_FIRST_WEEKDAY,
  ELDER,
  TODAY,
  WEEKDAYS,
  calendarNotes,
  medicines,
} from "@/lib/data";
import type { AppState } from "@/lib/useAppState";
import { ChevronIcon, PillIcon } from "../Icons";

const DOT_COLOR = { ok: "var(--green-500)", terlewat: "var(--amber)", stok: "#d9534f" } as const;

export default function Kalender({ app }: { app: AppState }) {
  const cells: (number | null)[] = [
    ...Array<null>(DEC_FIRST_WEEKDAY).fill(null),
    ...Array.from({ length: DAYS_IN_MONTH }, (_, i) => i + 1),
  ];
  const sel = app.selectedDay;
  const weekday = WEEKDAYS[(DEC_FIRST_WEEKDAY + sel - 1) % 7];
  const note = calendarNotes[sel];

  function dotFor(day: number) {
    const kinds = calendarNotes[day]?.kinds ?? [];
    if (kinds.includes("stok")) return DOT_COLOR.stok;
    if (kinds.includes("terlewat")) return DOT_COLOR.terlewat;
    if (day < TODAY.day || (day === TODAY.day && app.nextDose === null)) return DOT_COLOR.ok;
    if (day >= TODAY.day) return "var(--line)";
    return "transparent";
  }

  return (
    <div className="scroll">
      <div className="row between">
        <h1 className="h1">Kalender {ELDER.name}</h1>
        <button className="btn btn-primary" style={{ borderRadius: 22 }} onClick={() => app.showToast("Form tambah obat (belum dibuat di prototipe)")}>
          + Obat
        </button>
      </div>

      <section className="card-lg col gap-12">
        <div className="row between">
          <button className="btn btn-round" style={{ background: "var(--bg)" }} aria-label="Bulan sebelumnya">
            <ChevronIcon dir="left" size={18} />
          </button>
          <span style={{ fontSize: 16, fontWeight: 700 }}>{TODAY.monthName} {TODAY.year}</span>
          <button className="btn btn-round" style={{ background: "var(--bg)" }} aria-label="Bulan berikutnya">
            <ChevronIcon size={18} />
          </button>
        </div>
        <div className="grid-7">
          {WEEKDAYS.map((w) => (
            <span key={w} className="cal-head">{w.slice(0, 3)}</span>
          ))}
        </div>
        <div className="grid-7">
          {cells.map((day, i) => {
            if (day === null) return <span key={`b${i}`} />;
            const isKontrol = calendarNotes[day]?.kinds.includes("kontrol");
            const isSel = day === sel;
            return (
              <button
                key={day}
                className={`cal-cell${isKontrol ? " kontrol" : ""}${isSel ? " selected" : ""}`}
                aria-label={`${day} ${TODAY.monthName}`}
                aria-pressed={isSel}
                onClick={() => app.setSelectedDay(day)}
              >
                {day}
                <span className="dot" style={{ width: 5, height: 5, background: isSel ? "#fff" : dotFor(day) }} />
              </button>
            );
          })}
        </div>
        <div className="legend">
          <span><span className="dot" style={{ width: 10, height: 10, background: DOT_COLOR.ok }} />Semua diminum</span>
          <span><span className="dot" style={{ width: 10, height: 10, background: DOT_COLOR.terlewat }} />Ada terlewat</span>
          <span><span className="dot" style={{ width: 10, height: 10, border: "1.5px dashed var(--green-700)" }} />Kontrol dokter</span>
          <span><span className="dot" style={{ width: 10, height: 10, background: DOT_COLOR.stok }} />Stok habis</span>
        </div>
      </section>

      <section className="col gap-10">
        <span className="section-title">{weekday}, {sel} {TODAY.monthName}</span>
        <div className="card" style={{ fontSize: 14, lineHeight: 1.5 }}>
          {note?.text ??
            (sel === TODAY.day
              ? "Hari ini. Lihat progres dosis di Beranda."
              : "Jadwal obat seperti biasa: Amlodipin 07.00, Metformin 12.00 dan 19.00.")}
        </div>
      </section>

      <section className="col gap-10">
        <span className="section-title">Obat aktif</span>
        {medicines.map((m) => (
          <div key={m.id} className="card row gap-12">
            <div className="icon-tile"><PillIcon size={20} /></div>
            <div className="col" style={{ flex: 1, gap: 2 }}>
              <span style={{ fontSize: 15, fontWeight: 600 }}>{m.name} {m.dose}</span>
              <span className="small muted">
                {m.frequency} · {m.times.join(" & ")}
                {m.rule !== "bebas" ? ` · ${m.rule}` : ` · sisa ${m.stockLeft} tablet`}
              </span>
            </div>
            {m.stockEmptyOn && <span className="chip chip-red">Stok {m.stockEmptyOn}</span>}
          </div>
        ))}
      </section>
    </div>
  );
}
