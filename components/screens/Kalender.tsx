import {
  DAYS_IN_MONTH,
  DEC_FIRST_WEEKDAY,
  ELDER,
  TODAY,
  WEEKDAYS,
  calendarNotes,
  companions,
} from "@/lib/data";
import { frequencyLabel, rupiah, stockInfo, weekdayOf } from "@/lib/health";
import type { AppState } from "@/lib/useAppState";
import { ChevronIcon, PillIcon } from "../Icons";

const DOT_COLOR = { ok: "var(--green-500)", terlewat: "var(--amber)", stok: "#d9534f" } as const;

export default function Kalender({ app }: { app: AppState }) {
  const cells: (number | null)[] = [
    ...Array<null>(DEC_FIRST_WEEKDAY).fill(null),
    ...Array.from({ length: DAYS_IN_MONTH }, (_, i) => i + 1),
  ];
  const sel = app.selectedDay;
  const note = calendarNotes[sel];
  const apptsOnSel = app.appointments.filter((a) => a.day === sel);
  const stockOuts = app.medicines.map((m) => ({ m, s: stockInfo(m) })).filter(({ s }) => s.low);
  const stockOnSel = stockOuts.filter(({ s }) => s.emptyDay === sel);

  function dotFor(day: number) {
    if (stockOuts.some(({ s }) => s.emptyDay === day)) return DOT_COLOR.stok;
    if (calendarNotes[day]?.kinds.includes("terlewat")) return DOT_COLOR.terlewat;
    if (day < TODAY.day || (day === TODAY.day && app.nextDose === null)) return DOT_COLOR.ok;
    return "var(--line)";
  }

  return (
    <div className="scroll">
      <div className="row between">
        <h1 className="h1">Kalender {ELDER.name}</h1>
        <button className="btn btn-primary" style={{ borderRadius: 22 }} onClick={() => app.openSheet("obat")}>
          + Obat
        </button>
      </div>

      <section className="card-lg col gap-12">
        <div className="row between">
          <button className="btn btn-round" style={{ background: "var(--bg)" }} aria-label="Bulan sebelumnya" onClick={() => app.showToast("Prototipe hanya menampilkan Desember 2026")}>
            <ChevronIcon dir="left" size={18} />
          </button>
          <span style={{ fontSize: 16, fontWeight: 700 }}>{TODAY.monthName} {TODAY.year}</span>
          <button className="btn btn-round" style={{ background: "var(--bg)" }} aria-label="Bulan berikutnya" onClick={() => app.showToast("Prototipe hanya menampilkan Desember 2026")}>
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
            const isKontrol = app.appointments.some((a) => a.day === day);
            const isSel = day === sel;
            return (
              <button
                key={day}
                className={`cal-cell${isKontrol ? " kontrol" : ""}${isSel ? " selected" : ""}`}
                aria-label={`${day} ${TODAY.monthName}${isKontrol ? ", ada jadwal kontrol" : ""}`}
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
        <div className="row between">
          <span className="section-title">{weekdayOf(sel)}, {sel} {TODAY.monthName}</span>
          {sel > TODAY.day && (
            <button className="link" onClick={() => app.openSheet("janji")}>+ Janji kontrol</button>
          )}
        </div>

        {apptsOnSel.map((a) => {
          const booking = app.bookings.find((b) => b.id === a.bookingId);
          const comp = booking ? companions.find((c) => c.id === booking.companionId) : null;
          return (
            <div key={a.id} className="card col gap-8" style={{ border: "1.5px dashed var(--green-700)" }}>
              <span className="eyebrow" style={{ color: "var(--green-700)" }}>KONTROL · {a.time}</span>
              <span style={{ fontSize: 15, fontWeight: 700 }}>{a.place}</span>
              <span className="small muted" style={{ lineHeight: 1.5 }}>{a.purpose}</span>
              {booking && comp ? (
                <div className="row between" style={{ background: "var(--green-100)", borderRadius: 12, padding: "10px 12px" }}>
                  <span className="col" style={{ gap: 2 }}>
                    <span style={{ fontSize: 13, fontWeight: 700 }}>Pendamping: {comp.name}</span>
                    <span className="small muted">{booking.hours} jam · {rupiah(booking.total)}</span>
                  </span>
                  <span className="chip chip-amber">{booking.status}</span>
                </div>
              ) : a.escort ? (
                <span className="small" style={{ color: "var(--green-700)", fontWeight: 700 }}>Diantar {a.escort}</span>
              ) : (
                sel > TODAY.day && (
                  <div className="row gap-8">
                    <span className="small" style={{ color: "var(--amber-ink)", fontWeight: 700, flex: 1 }}>Belum ada yang mengantar</span>
                    <button className="btn btn-outline" style={{ minHeight: 40, fontSize: 13 }} onClick={() => app.openCompanions(a.id, "kalender")}>
                      Pesan pendamping
                    </button>
                  </div>
                )
              )}
            </div>
          );
        })}

        {stockOnSel.map(({ m }) => (
          <div key={m.id} className="card" style={{ background: "var(--red-bg)", fontSize: 14, lineHeight: 1.5 }}>
            Stok <b>{m.name}</b> diperkirakan habis hari ini. Tebus resep sebelum tanggal ini.
          </div>
        ))}

        {(note || (apptsOnSel.length === 0 && stockOnSel.length === 0)) && (
          <div className="card" style={{ fontSize: 14, lineHeight: 1.5 }}>
            {note?.text ??
              (sel === TODAY.day
                ? "Hari ini. Lihat progres dosis di Beranda."
                : `Jadwal obat seperti biasa: ${app.medicines.map((m) => `${m.name} ${m.times.join(" & ")}`).join(", ")}.`)}
          </div>
        )}
      </section>

      <section className="col gap-10">
        <span className="section-title">Obat aktif ({app.medicines.length})</span>
        {app.medicines.map((m) => {
          const s = stockInfo(m);
          return (
            <div key={m.id} className="card row gap-12">
              <div className="icon-tile"><PillIcon size={20} /></div>
              <div className="col" style={{ flex: 1, gap: 2 }}>
                <span style={{ fontSize: 15, fontWeight: 600 }}>{m.name} {m.dose}</span>
                <span className="small muted">
                  {frequencyLabel(m)} · {m.times.join(" & ")}
                  {m.rule !== "bebas" ? ` · ${m.rule}` : ""} · sisa {m.stockLeft}
                </span>
              </div>
              {s.low && <span className="chip chip-red">Habis {s.label}</span>}
            </div>
          );
        })}
      </section>
    </div>
  );
}
