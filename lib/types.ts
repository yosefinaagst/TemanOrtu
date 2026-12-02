export type Screen =
  | "onboarding"
  | "beranda"
  | "kalender"
  | "kesehatan"
  | "keluarga"
  | "pro"
  | "lansia";

export type DoseStatus = "diminum" | "menunggu" | "terlewat";

export interface Medicine {
  id: string;
  name: string;
  dose: string;
  frequency: string;
  times: string[];
  rule: "sebelum makan" | "sesudah makan" | "bebas";
  stockLeft: number;
  stockEmptyOn?: string;
}

export interface Dose {
  id: string;
  medicineId: string;
  time: string;
  status: DoseStatus;
  takenAt?: string;
  takenBy?: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  initial: string;
  city: string;
  role: "Admin" | "Anggota";
  color: string;
}

export interface Task {
  id: string;
  title: string;
  when: string;
  assignee?: string;
}

export interface BloodPressure {
  day: string;
  systolic: number;
  diastolic: number;
}

export type DayKind = "ok" | "terlewat" | "stok" | "kontrol";

export interface CalendarNote {
  kinds: DayKind[];
  text: string;
}

export type Plan = "bulanan" | "tahunan";
