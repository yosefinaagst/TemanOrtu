import { ELDER, FREE_MEMBER_LIMIT } from "@/lib/data";
import { canInviteMember } from "@/lib/health";
import type { AppState } from "@/lib/useAppState";
import { LockIcon } from "../Icons";

export default function Keluarga({ app }: { app: AppState }) {
  const canInvite = canInviteMember(app.members, app.isPro);
  const used = Math.min(app.members.length / FREE_MEMBER_LIMIT, 1);

  return (
    <div className="scroll">
      <h1 className="h1">Tim keluarga</h1>

      <section className="card-lg col gap-10" style={{ borderRadius: 20 }}>
        <div className="row between">
          <span style={{ fontSize: 14, fontWeight: 700 }}>{app.isPro ? "Paket Pro" : "Paket Gratis"}</span>
          <span className={`chip ${app.isPro ? "chip-green" : canInvite ? "chip-green" : "chip-amber"}`}>
            {app.isPro ? `${app.members.length} anggota · tanpa batas` : `${app.members.length} / ${FREE_MEMBER_LIMIT} anggota`}
          </span>
        </div>
        {!app.isPro && (
          <>
            <div style={{ height: 8, borderRadius: 4, background: "var(--green-100)", overflow: "hidden" }}>
              <div style={{ width: `${used * 100}%`, height: 8, background: "var(--green-500)" }} />
            </div>
            <span className="small muted">
              Paket Gratis untuk {FREE_MEMBER_LIMIT} anggota keluarga. Anggota ke-{FREE_MEMBER_LIMIT + 1} dan seterusnya butuh Pro.
            </span>
          </>
        )}
      </section>

      <section className="col gap-10">
        <span className="section-title">Yang dipantau</span>
        <div className="card row gap-12">
          <div className="avatar" style={{ background: "var(--green-100)", color: "var(--green-700)" }}>{ELDER.initial}</div>
          <div className="col" style={{ flex: 1, gap: 2 }}>
            <span style={{ fontSize: 15, fontWeight: 600 }}>{ELDER.name}</span>
            <span className="small muted">HP tersambung · Mode Lansia aktif</span>
          </div>
          <span className="dot" style={{ width: 10, height: 10, background: "var(--green-500)" }} aria-label="Tersambung" />
        </div>
      </section>

      <section className="col gap-10">
        <span className="section-title">Anggota</span>
        {app.members.map((m, i) => (
          <div key={m.id} className="card row gap-12">
            <div className="avatar" style={{ background: m.color, color: i === 0 ? "#fff" : "var(--ink)" }}>{m.initial}</div>
            <div className="col" style={{ flex: 1, gap: 2 }}>
              <span style={{ fontSize: 15, fontWeight: 600 }}>{m.name}{i === 0 ? " (kamu)" : ""}</span>
              <span className="small muted">{m.city} · {m.role}</span>
            </div>
          </div>
        ))}
        <button
          className="card row gap-12"
          style={{ minHeight: 64, border: `1.5px dashed ${canInvite ? "var(--green-300)" : "var(--amber)"}`, textAlign: "left", color: "var(--ink)" }}
          onClick={app.inviteMember}
        >
          <div className="avatar" style={{ background: canInvite ? "var(--green-100)" : "var(--amber-bg)", color: canInvite ? "var(--green-700)" : "#b45309" }}>
            {canInvite ? "+" : <LockIcon size={20} />}
          </div>
          <span className="col" style={{ flex: 1, gap: 2 }}>
            <span style={{ fontSize: 15, fontWeight: 700 }}>Undang anggota ke-{app.members.length + 1}</span>
            <span className="small muted">{canInvite ? "Kirim tautan undangan lewat WhatsApp" : "Butuh paket Pro"}</span>
          </span>
          {!canInvite && <span className="chip" style={{ background: "var(--green-700)", color: "#fff" }}>PRO</span>}
        </button>
      </section>

      <section className="col gap-10">
        <span className="section-title">Pembagian tugas</span>
        <div className="card col gap-12">
          {app.tasks.map((t, i) => (
            <div key={t.id} className="col gap-12">
              {i > 0 && <div style={{ height: 1, background: "var(--line)" }} />}
              <div className="row between gap-8">
                <span className="col" style={{ gap: 2 }}>
                  <span style={{ fontSize: 14, fontWeight: 600 }}>{t.title}</span>
                  <span className="small muted">{t.when}</span>
                </span>
                {t.assignee ? (
                  <span className="chip chip-green">{t.assignee}</span>
                ) : (
                  <span className="col gap-4" style={{ alignItems: "flex-end" }}>
                    <button className="btn btn-outline" style={{ minHeight: 36, fontSize: 12, padding: "0 10px", borderRadius: 10 }} onClick={() => app.takeTask(t.id)}>
                      Ambil tugas
                    </button>
                    {t.appointmentId && (
                      <button className="link" style={{ fontSize: 12 }} onClick={() => app.openCompanions(t.appointmentId!, "keluarga")}>
                        atau pesan pendamping
                      </button>
                    )}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
