"use client";

import { useState } from "react";
import { initialDoses, initialMembers, initialTasks, nextInvitees } from "./data";
import { canInviteMember, nowLabel } from "./health";
import type { Dose, FamilyMember, Plan, Screen, Task } from "./types";

/**
 * State aplikasi untuk prototipe. Di produksi, bagian ini diganti
 * dengan data dari backend (mis. API route + database).
 */
export function useAppState() {
  const [screen, setScreen] = useState<Screen>("onboarding");
  const [doses, setDoses] = useState<Dose[]>(initialDoses);
  const [members, setMembers] = useState<FamilyMember[]>(initialMembers);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [isPro, setIsPro] = useState(false);
  const [plan, setPlan] = useState<Plan>("tahunan");
  const [selectedDay, setSelectedDay] = useState(2);
  const [toast, setToast] = useState<string | null>(null);

  const nextDose = doses.find((d) => d.status === "menunggu") ?? null;

  function showToast(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(null), 2600);
  }

  /** Lansia menekan "Sudah diminum". */
  function markNextDoseTaken() {
    if (!nextDose) return;
    setDoses((ds) =>
      ds.map((d) =>
        d.id === nextDose.id ? { ...d, status: "diminum", takenAt: nowLabel(), takenBy: "Ibu" } : d,
      ),
    );
  }

  function undoLastDose() {
    setDoses((ds) => {
      const last = [...ds].reverse().find((d) => d.status === "diminum" && d.id === "d3");
      if (!last) return ds;
      return ds.map((d) =>
        d.id === last.id ? { ...d, status: "menunggu", takenAt: undefined, takenBy: undefined } : d,
      );
    });
  }

  /** Undang anggota. Kalau sudah 2 anggota dan belum Pro, arahkan ke halaman Pro. */
  function inviteMember() {
    if (!canInviteMember(members, isPro)) {
      setScreen("pro");
      return;
    }
    const candidate = nextInvitees[members.length - initialMembers.length];
    if (!candidate) {
      showToast("Contoh undangan sudah habis untuk demo ini");
      return;
    }
    setMembers((ms) => [...ms, { ...candidate, id: `m${ms.length + 1}` }]);
    showToast(`${candidate.name} bergabung ke tim keluarga`);
  }

  function upgradeToPro() {
    setIsPro(true);
    setScreen("keluarga");
    showToast("Pro aktif. Sekarang bisa undang anggota tanpa batas");
  }

  function takeTask(taskId: string) {
    setTasks((ts) => ts.map((t) => (t.id === taskId ? { ...t, assignee: "Rina" } : t)));
  }

  return {
    screen,
    go: setScreen,
    doses,
    nextDose,
    markNextDoseTaken,
    undoLastDose,
    members,
    inviteMember,
    tasks,
    takeTask,
    isPro,
    plan,
    setPlan,
    upgradeToPro,
    selectedDay,
    setSelectedDay,
    toast,
    showToast,
  };
}

export type AppState = ReturnType<typeof useAppState>;
