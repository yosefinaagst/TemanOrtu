import { ELDER, TODAY, medicines } from "@/lib/data";
import type { AppState } from "@/lib/useAppState";
import { AlertIcon, CheckIcon, PhoneIcon, PillIcon, SpeakerIcon } from "../Icons";

/** Membacakan teks dengan suara (Web Speech API, bahasa Indonesia). */
function speak(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "id-ID";
  u.rate = 0.9;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

export default function ModeLansia({ app }: { app: AppState }) {
  const dose = app.nextDose;
  const med = dose ? medicines.find((m) => m.id === dose.medicineId) : null;
  const reminder = med && dose
    ? `${ELDER.shortName}, waktunya minum obat ${med.name}, satu tablet${med.rule !== "bebas" ? `, ${med.rule}` : ""}.`
    : `${ELDER.shortName}, semua obat hari ini sudah diminum. Terima kasih.`;

  return (
    <div className="scroll elder">
      <header className="row between" style={{ alignItems: "flex-start" }}>
        <div className="col gap-4">
          <span className="muted" style={{ fontSize: 18, fontWeight: 600 }}>{TODAY.weekday}, {TODAY.day} {TODAY.monthName}</span>
          <span style={{ fontSize: 26, fontWeight: 800 }}>Selamat sore, {ELDER.shortName}</span>
        </div>
        <button className="btn btn-round" style={{ width: 56, height: 56, background: "var(--green-100)", color: "var(--green-700)", flexShrink: 0 }} aria-label="Bacakan dengan suara" onClick={() => speak(reminder)}>
          <SpeakerIcon size={28} strokeWidth={2} />
        </button>
      </header>

      {med && dose ? (
        <section className="col gap-16" style={{ flex: 1, background: "#fff", borderRadius: 28, padding: 24, border: "2px solid var(--green-200)" }}>
          <span style={{ fontSize: 20, fontWeight: 700, color: "var(--green-700)" }}>Waktunya minum obat</span>
          <div className="row gap-16">
            <div className="icon-tile" style={{ width: 80, height: 80, borderRadius: 24 }}>
              <PillIcon size={44} strokeWidth={1.6} />
            </div>
            <div className="col gap-4">
              <span style={{ fontSize: 28, fontWeight: 800, lineHeight: 1.15 }}>{med.name}</span>
              <span className="muted" style={{ fontSize: 20 }}>1 tablet · pukul {dose.time}</span>
            </div>
          </div>
          {med.rule !== "bebas" && (
            <span style={{ fontSize: 20, fontWeight: 600, background: "var(--amber-bg)", color: "var(--amber-ink)", padding: "12px 16px", borderRadius: 16 }}>
              Diminum {med.rule}
            </span>
          )}
          <button className="elder-big-btn" style={{ marginTop: "auto" }} onClick={app.markNextDoseTaken}>
            <CheckIcon size={34} strokeWidth={3} /> Sudah diminum
          </button>
          <button
            className="btn"
            style={{ minHeight: 56, borderRadius: 18, border: "2px solid var(--green-200)", background: "#fff", color: "var(--ink)", fontSize: 19 }}
            onClick={() => app.showToast("Diingatkan lagi 10 menit")}
          >
            Ingatkan 10 menit lagi
          </button>
        </section>
      ) : (
        <section className="col gap-16" style={{ flex: 1, background: "var(--green-100)", borderRadius: 28, padding: 24, alignItems: "center", justifyContent: "center", textAlign: "center" }}>
          <div className="avatar" style={{ width: 120, height: 120, background: "var(--green-700)", color: "#fff" }}>
            <CheckIcon size={64} strokeWidth={3} />
          </div>
          <span style={{ fontSize: 30, fontWeight: 800 }}>Terima kasih, Bu</span>
          <span style={{ fontSize: 20, color: "#2e4a3b", lineHeight: 1.4 }}>
            {app.members.map((m) => m.name).join(" dan ")} sudah dikabari. Obat berikutnya besok pukul 07.00.
          </span>
          <button className="btn btn-outline" style={{ minHeight: 52, fontSize: 18, background: "transparent" }} onClick={app.undoLastDose}>
            Batal, belum diminum
          </button>
        </section>
      )}

      <div className="row gap-12">
        <button className="elder-btn" style={{ border: "2px solid var(--green-700)", background: "#fff", color: "var(--green-700)" }} onClick={() => app.showToast("Menelepon Rina…")}>
          <PhoneIcon size={28} strokeWidth={2} /> Telepon Rina
        </button>
        <button className="elder-btn" style={{ border: "none", background: "var(--red)", color: "#fff" }} onClick={() => app.showToast("SOS terkirim ke semua anggota keluarga")}>
          <AlertIcon size={28} strokeWidth={2} /> SOS Darurat
        </button>
      </div>
      <button className="link" style={{ fontSize: 14, color: "var(--muted)", fontWeight: 500 }} onClick={() => app.go("onboarding")}>
        Keluar dari Mode Lansia (demo)
      </button>
    </div>
  );
}
