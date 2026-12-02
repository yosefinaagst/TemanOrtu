import type { AppState } from "@/lib/useAppState";
import { CheckIcon, HeartIcon, UserIcon, UsersIcon } from "../Icons";

export default function Onboarding({ app }: { app: AppState }) {
  return (
    <div className="scroll" style={{ padding: "28px 24px 32px", gap: 24 }}>
      <div className="row gap-10">
        <div className="icon-tile" style={{ width: 36, height: 36, background: "var(--green-700)", color: "#fff" }}>
          <HeartIcon size={20} strokeWidth={2} />
        </div>
        <span style={{ fontSize: 20, fontWeight: 800 }}>TemanOrtu</span>
      </div>

      {/* Ilustrasi ringkas: notifikasi + jadwal + anggota keluarga */}
      <div style={{ height: 240, borderRadius: 28, background: "var(--green-100)", position: "relative", overflow: "hidden", flexShrink: 0 }}>
        <div style={{ position: "absolute", width: 220, height: 220, borderRadius: "50%", background: "var(--green-200)", left: -40, top: 60 }} />
        <div style={{ position: "absolute", width: 160, height: 160, borderRadius: "50%", background: "#bfe0cb", right: -30, top: -30 }} />
        <div className="card row gap-10" style={{ position: "absolute", left: 24, top: 32, width: 210, padding: "12px 14px" }}>
          <div className="icon-tile" style={{ width: 32, height: 32, borderRadius: 10 }}>
            <CheckIcon size={16} strokeWidth={2.4} />
          </div>
          <div className="col">
            <span style={{ fontSize: 13, fontWeight: 700 }}>Ibu sudah minum obat</span>
            <span className="small muted">07.12 · Amlodipin</span>
          </div>
        </div>
        <div className="card col gap-4" style={{ position: "absolute", right: 20, top: 118, width: 170, padding: "12px 14px" }}>
          <span className="small muted">Sabtu, 5 Des</span>
          <span style={{ fontSize: 13, fontWeight: 700 }}>Kontrol ke Puskesmas</span>
          <span className="small" style={{ color: "var(--green-700)", fontWeight: 600 }}>Diantar Dimas</span>
        </div>
      </div>

      <div className="col gap-8">
        <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800, lineHeight: 1.2 }}>Tenang walau jauh dari orang tua</h1>
        <p className="muted" style={{ margin: 0, fontSize: 15, lineHeight: 1.5 }}>
          Pantau obat, jadwal kontrol, dan kabar orang tua bersama seluruh keluarga.
        </p>
      </div>

      <div className="col gap-12" style={{ marginTop: "auto" }}>
        <span style={{ fontSize: 14, fontWeight: 600 }}>Siapa yang memakai HP ini?</span>
        <button className="btn btn-primary" style={{ minHeight: 64, justifyContent: "flex-start", borderRadius: 18, gap: 14, padding: "0 18px" }} onClick={() => app.go("beranda")}>
          <UsersIcon size={24} />
          <span className="col" style={{ alignItems: "flex-start" }}>
            <span style={{ fontSize: 16 }}>Saya anggota keluarga</span>
            <span style={{ fontSize: 12, fontWeight: 500, color: "#d4eedd" }}>Atur dan pantau orang tua</span>
          </span>
        </button>
        <button className="btn btn-ghost" style={{ minHeight: 64, justifyContent: "flex-start", borderRadius: 18, gap: 14, padding: "0 18px", color: "var(--ink)" }} onClick={() => app.go("lansia")}>
          <span style={{ color: "var(--green-700)", display: "flex" }}><UserIcon size={24} /></span>
          <span className="col" style={{ alignItems: "flex-start" }}>
            <span style={{ fontSize: 16 }}>Saya orang tua</span>
            <span className="muted" style={{ fontSize: 12, fontWeight: 500 }}>Tampilan besar dan sederhana</span>
          </span>
        </button>
      </div>
    </div>
  );
}
