export type Screen =
  | "onboarding"
  | "beranda"
  | "kalender"
  | "kesehatan"
  | "keluarga"
  | "pro"
  | "lansia"
  | "pendamping";

/** Bottom sheet (form) yang sedang terbuka. */
export type Sheet = null | "obat" | "tensi" | "janji";

export type DoseStatus = "diminum" | "menunggu" | "terlewat";

export type MedRule = "sebelum makan" | "sesudah makan" | "bebas";

export interface Medicine {
  id: string;
  name: string;
  dose: string;
  /** Jam minum, format "07.00". Panjang array = berapa kali sehari. */
  times: string[];
  rule: MedRule;
  stockLeft: number;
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
  appointmentId?: string;
}

export interface BloodPressure {
  day: string;
  systolic: number;
  diastolic: number;
}

export interface Appointment {
  id: string;
  /** Tanggal di bulan Desember 2026 (prototipe hanya 1 bulan). */
  day: number;
  time: string;
  place: string;
  purpose: string;
  /** Siapa yang mengantar: nama anggota keluarga atau pendamping. */
  escort?: string;
  bookingId?: string;
}

export interface Companion {
  id: string;
  name: string;
  initial: string;
  age: number;
  city: string;
  experienceYears: number;
  rating: number;
  reviews: number;
  pricePerHour: number;
  skills: string[];
  color: string;
}

export interface Booking {
  id: string;
  companionId: string;
  appointmentId: string;
  hours: number;
  total: number;
  note?: string;
  status: "Menunggu konfirmasi" | "Terkonfirmasi";
}

export type DayKind = "ok" | "terlewat" | "stok" | "kontrol";

export interface CalendarNote {
  kinds: DayKind[];
  text: string;
}

export type Plan = "bulanan" | "tahunan";

export interface NewMedicineInput {
  name: string;
  dose: string;
  times: string[];
  rule: MedRule;
  stockLeft: number;
}

export interface NewAppointmentInput {
  day: number;
  time: string;
  place: string;
  purpose: string;
  escort?: string;
}
