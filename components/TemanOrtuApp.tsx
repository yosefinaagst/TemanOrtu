"use client";

import { useAppState } from "@/lib/useAppState";
import BottomNav from "./BottomNav";
import Beranda from "./screens/Beranda";
import Kalender from "./screens/Kalender";
import Keluarga from "./screens/Keluarga";
import Kesehatan from "./screens/Kesehatan";
import ModeLansia from "./screens/ModeLansia";
import Onboarding from "./screens/Onboarding";
import Pro from "./screens/Pro";

/** Layar yang menampilkan navigasi bawah (mode keluarga). */
const WITH_NAV = new Set(["beranda", "kalender", "kesehatan", "keluarga"]);

export default function TemanOrtuApp() {
  const app = useAppState();

  return (
    <main className="stage">
      <div className="phone">
        {app.screen === "onboarding" && <Onboarding app={app} />}
        {app.screen === "beranda" && <Beranda app={app} />}
        {app.screen === "kalender" && <Kalender app={app} />}
        {app.screen === "kesehatan" && <Kesehatan app={app} />}
        {app.screen === "keluarga" && <Keluarga app={app} />}
        {app.screen === "pro" && <Pro app={app} />}
        {app.screen === "lansia" && <ModeLansia app={app} />}

        {WITH_NAV.has(app.screen) && <BottomNav active={app.screen} go={app.go} />}
        {app.toast && (
          <div className="toast" role="status">
            {app.toast}
          </div>
        )}
      </div>
    </main>
  );
}
