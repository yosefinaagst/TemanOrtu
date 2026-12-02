"use client";

import { useState } from "react";
import {
  companions,
  initialAppointments,
  initialBloodPressure,
  initialDoses,
  initialMedicines,
  initialMembers,
  initialTasks,
  nextInvitees,
} from "./data";
import { canInviteMember, nowLabel, shortDate } from "./health";
import type {
  Appointment,
  BloodPressure,
  Booking,
  Dose,
  FamilyMember,
  Medicine,
  NewAppointmentInput,
  NewMedicineInput,
  Plan,
  Screen,
  Sheet,
  Task,
} from "./types";

let idSeq = 100;
const newId = (prefix: string) => `${prefix}${++idSeq}`;

/**
 * State aplikasi untuk prototipe. Di produksi, bagian ini diganti
 * dengan data dari backend (mis. API route + database).
 */
export function useAppState() {
  const [screen, setScreen] = useState<Screen>("onboarding");
  const [sheet, setSheet] = useState<Sheet>(null);
  const [medicines, setMedicines] = useState<Medicine[]>(initialMedicines);
  const [doses, setDoses] = useState<Dose[]>(initialDoses);
  const [bloodPressure, setBloodPressure] = useState<BloodPressure[]>(initialBloodPressure);
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [members, setMembers] = useState<FamilyMember[]>(initialMembers);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [isPro, setIsPro] = useState(false);
  const [plan, setPlan] = useState<Plan>("tahunan");
  const [selectedDay, setSelectedDay] = useState(2);
  const [toast, setToast] = useState<string | null>(null);
  /** Janji kontrol yang sedang dicarikan pendamping. */
  const [escortFor, setEscortFor] = useState<string | null>(null);
  /** Layar untuk kembali dari halaman pendamping. */
  const [returnTo, setReturnTo] = useState<Screen>("kalender");
  const [lastTakenId, setLastTakenId] = useState<string | null>(null);

  const nextDose = doses.find((d) => d.status === "menunggu") ?? null;

  function showToast(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(null), 2600);
  }

  // ---------- Obat ----------

  /** Lansia menekan "Sudah diminum". */
  function markNextDoseTaken() {
    if (!nextDose) return;
    setLastTakenId(nextDose.id);
    setDoses((ds) =>
      ds.map((d) =>
        d.id === nextDose.id ? { ...d, status: "diminum", takenAt: nowLabel(), takenBy: "Ibu" } : d,
      ),
    );
  }

  /** Batalkan konfirmasi terakhir dari Mode Lansia (kalau salah pencet). */
  function undoLastDose() {
    if (!lastTakenId) return;
    setDoses((ds) =>
      ds.map((d) => (d.id === lastTakenId ? { ...d, status: "menunggu", takenAt: undefined, takenBy: undefined } : d)),
    );
    setLastTakenId(null);
  }

  function addMedicine(input: NewMedicineInput) {
    const med: Medicine = { id: newId("med"), ...input };
    setMedicines((ms) => [...ms, med]);
    // Tambahkan dosis hari ini untuk setiap jam minum, lalu urutkan berdasarkan jam.
    setDoses((ds) =>
      [...ds, ...med.times.map<Dose>((time) => ({ id: newId("dose"), medicineId: med.id, time, status: "menunggu" }))].sort(
        (a, b) => a.time.localeCompare(b.time),
      ),
    );
    setSheet(null);
    showToast(`${med.name} ditambahkan. Pengingat aktif di HP Ibu`);
  }

  // ---------- Tensi ----------

  /** Mencatat tensi hari ini (menggantikan catatan hari ini kalau sudah ada). */
  function recordBloodPressure(systolic: number, diastolic: number) {
    setBloodPressure((bp) => [...bp.slice(0, -1), { ...bp[bp.length - 1], systolic, diastolic }]);
    setSheet(null);
    showToast(`Tensi ${systolic}/${diastolic} tercatat`);
  }

  // ---------- Janji kontrol ----------

  function addAppointment(input: NewAppointmentInput, thenFindCompanion: boolean) {
    const appt: Appointment = { id: newId("appt"), ...input };
    setAppointments((as) => [...as, appt].sort((a, b) => a.day - b.day));
    setTasks((ts) => [
      ...ts,
      {
        id: newId("task"),
        title: `Antar kontrol ke ${input.place.split(" · ")[0]}`,
        when: shortDate(input.day, input.time),
        assignee: input.escort,
        appointmentId: appt.id,
      },
    ]);
    setSheet(null);
    setSelectedDay(input.day);
    if (thenFindCompanion) {
      openCompanions(appt.id, "kalender");
      showToast("Jadwal kontrol disimpan. Pilih pendamping");
    } else {
      setScreen("kalender");
      showToast("Jadwal kontrol disimpan di kalender");
    }
  }

  // ---------- Pendamping ----------

  function openCompanions(appointmentId: string | null, from: Screen) {
    const target =
      appointmentId ??
      appointments.find((a) => !a.escort && a.day >= 2)?.id ??
      null;
    setEscortFor(target);
    setReturnTo(from);
    setScreen("pendamping");
  }

  function bookCompanion(companionId: string, appointmentId: string, hours: number, note?: string) {
    const c = companions.find((x) => x.id === companionId)!;
    const appt = appointments.find((a) => a.id === appointmentId)!;
    const booking: Booking = {
      id: newId("bk"),
      companionId,
      appointmentId,
      hours,
      total: hours * c.pricePerHour,
      note,
      status: "Menunggu konfirmasi",
    };
    setBookings((bs) => [...bs, booking]);
    setAppointments((as) =>
      as.map((a) => (a.id === appointmentId ? { ...a, escort: c.name, bookingId: booking.id } : a)),
    );
    setTasks((ts) => ts.map((t) => (t.appointmentId === appointmentId ? { ...t, assignee: `${c.name} (pendamping)` } : t)));
    setSelectedDay(appt.day);
    setScreen("kalender");
    showToast(`${c.name} dipesan untuk ${shortDate(appt.day, appt.time)}`);
  }

  // ---------- Keluarga ----------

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
    setMembers((ms) => [...ms, { ...candidate, id: newId("m") }]);
    showToast(`${candidate.name} bergabung ke tim keluarga`);
  }

  function upgradeToPro() {
    setIsPro(true);
    setScreen("keluarga");
    showToast("Pro aktif. Sekarang bisa undang anggota tanpa batas");
  }

  function takeTask(taskId: string) {
    const task = tasks.find((t) => t.id === taskId);
    setTasks((ts) => ts.map((t) => (t.id === taskId ? { ...t, assignee: "Rina" } : t)));
    if (task?.appointmentId) {
      setAppointments((as) => as.map((a) => (a.id === task.appointmentId ? { ...a, escort: "Rina" } : a)));
    }
  }

  return {
    screen,
    go: setScreen,
    sheet,
    openSheet: setSheet,
    closeSheet: () => setSheet(null),
    medicines,
    doses,
    nextDose,
    markNextDoseTaken,
    undoLastDose,
    addMedicine,
    bloodPressure,
    recordBloodPressure,
    appointments,
    addAppointment,
    bookings,
    escortFor,
    setEscortFor,
    returnTo,
    openCompanions,
    bookCompanion,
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
