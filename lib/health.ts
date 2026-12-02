import { BP_ALERT_DAYS, BP_LIMIT } from "./data";
import type { BloodPressure, Dose, FamilyMember } from "./types";
import { FREE_MEMBER_LIMIT } from "./data";

export function isAboveLimit(bp: BloodPressure) {
  return bp.systolic > BP_LIMIT.systolic || bp.diastolic > BP_LIMIT.diastolic;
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

export function nowLabel() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}.${String(d.getMinutes()).padStart(2, "0")}`;
}
