import {
  BP_ALERT_DAYS,
  BP_CRISIS,
  BP_LIMIT,
  DEC_FIRST_WEEKDAY,
  FREE_MEMBER_LIMIT,
  LOW_STOCK_DAYS,
  TODAY,
  WEEKDAYS,
} from "./data";
import type { BloodPressure, Dose, FamilyMember, Medicine } from "./types";

export function isAboveLimit(bp: Pick<BloodPressure, "systolic" | "diastolic">) {
  return bp.systolic > BP_LIMIT.systolic || bp.diastolic > BP_LIMIT.diastolic;
}

export function isCrisis(bp: Pick<BloodPressure, "systolic" | "diastolic">) {
  return bp.systolic >= BP_CRISIS.systolic || bp.diastolic >= BP_CRISIS.diastolic;
}

/**
 * Saran ke dokter muncul kalau N hari terakhir berturut-turut di atas batas.
 * Ini aturan sederhana berbasis batas dari dokter, BUKAN diagnosis.
 */
export function bloodPressureAlert(history: BloodPressure[]) {
  const recent = history.slice(-BP_ALERT_DAYS);
  if (recent.length < BP_ALERT_DAYS || !recent.every(isAboveLimit)) return null;
  const avg = (key: "systolic" | "diastolic") =>
    Math.round(recent.reduce((sum, r) => sum + r[key], 0) / recent.length);
  return { days: BP_ALERT_DAYS, systolic: avg("systolic"), diastolic: avg("diastolic") };
}

export function doseProgress(doses: Dose[]) {
  const taken = doses.filter((d) => d.status === "diminum").length;
  return { taken, total: doses.length, ratio: doses.length ? taken / doses.length : 0 };
}

export function canInviteMember(members: FamilyMember[], isPro: boolean) {
  return isPro || members.length < FREE_MEMBER_LIMIT;
}

/** Berapa hari lagi stok habis, dan tanggalnya (di bulan ini). */
export function stockInfo(m: Medicine) {
  const perDay = Math.max(m.times.length, 1);
  const daysLeft = Math.floor(m.stockLeft / perDay);
  const emptyDay = TODAY.day + daysLeft;
  return {
    daysLeft,
    emptyDay,
    low: daysLeft <= LOW_STOCK_DAYS,
    label: emptyDay <= 31 ? `${emptyDay} Des` : "> 31 Des",
  };
}

export function frequencyLabel(m: Pick<Medicine, "times">) {
  return `${m.times.length}× sehari`;
}

export function weekdayOf(day: number) {
  return WEEKDAYS[(DEC_FIRST_WEEKDAY + day - 1) % 7];
}

/** "Sab, 5 Des · 09.00" */
export function shortDate(day: number, time?: string) {
  return `${weekdayOf(day).slice(0, 3)}, ${day} Des${time ? ` · ${time}` : ""}`;
}

/** "09:00" (input type=time) → "09.00" */
export function toDotTime(t: string) {
  return t.replace(":", ".");
}

export function rupiah(n: number) {
  return "Rp" + n.toLocaleString("id-ID");
}

export function nowLabel() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}.${String(d.getMinutes()).padStart(2, "0")}`;
}
