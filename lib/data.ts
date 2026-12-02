import type {
  BloodPressure,
  CalendarNote,
  Dose,
  FamilyMember,
  Medicine,
  Task,
} from "./types";

/** Paket gratis maksimal 2 anggota keluarga. Anggota ke-3 dst wajib Pro. */
export const FREE_MEMBER_LIMIT = 2;

/** Batas tensi dari dokter (dipakai untuk saran). */
export const BP_LIMIT = { systolic: 140, diastolic: 90 };

/** Berapa hari berturut-turut di atas batas sebelum muncul saran ke dokter. */
export const BP_ALERT_DAYS = 3;

export const PRICES = {
  bulanan: { label: "Rp29.000", note: "per bulan" },
  tahunan: { label: "Rp290.000", note: "≈ Rp24.000/bulan" },
} as const;

export const ELDER = {
  name: "Ibu Sri",
  shortName: "Bu Sri",
  age: 67,
  initial: "BS",
};

export const TODAY = { day: 2, monthName: "Desember", year: 2026, weekday: "Rabu" };

export const medicines: Medicine[] = [
  {
    id: "amlo",
    name: "Amlodipin",
    dose: "5 mg",
    frequency: "1× sehari",
    times: ["07.00"],
    rule: "bebas",
    stockLeft: 12,
  },
  {
    id: "metf",
    name: "Metformin",
    dose: "500 mg",
    frequency: "2× sehari",
    times: ["12.00", "19.00"],
    rule: "sesudah makan",
    stockLeft: 24,
    stockEmptyOn: "14 Des",
  },
];

export const initialDoses: Dose[] = [
  { id: "d1", medicineId: "amlo", time: "07.00", status: "diminum", takenAt: "07.12", takenBy: "Ibu" },
  { id: "d2", medicineId: "metf", time: "12.00", status: "diminum", takenAt: "12.40", takenBy: "Ibu" },
  { id: "d3", medicineId: "metf", time: "19.00", status: "menunggu" },
];

export const initialMembers: FamilyMember[] = [
  { id: "m1", name: "Rina", initial: "R", city: "Jakarta", role: "Admin", color: "#157347" },
  { id: "m2", name: "Dimas", initial: "D", city: "Solo", role: "Anggota", color: "#7CC49B" },
];

/** Calon anggota berikutnya untuk demo undangan. */
export const nextInvitees: Omit<FamilyMember, "id">[] = [
  { name: "Andi", initial: "A", city: "Surabaya", role: "Anggota", color: "#A7D7B8" },
  { name: "Sari", initial: "S", city: "Bandung", role: "Anggota", color: "#CFE7D8" },
  { name: "Bayu", initial: "B", city: "Medan", role: "Anggota", color: "#BFE0CB" },
];

export const initialTasks: Task[] = [
  { id: "t1", title: "Antar kontrol ke Puskesmas", when: "Sab, 5 Des · 09.00", assignee: "Dimas" },
  { id: "t2", title: "Tebus resep Metformin", when: "Sebelum 14 Des", assignee: "Rina" },
  { id: "t3", title: "Kontrol dokter penyakit dalam", when: "Sab, 19 Des · 10.00" },
];

export const bloodPressure: BloodPressure[] = [
  { day: "Kam", systolic: 132, diastolic: 84 },
  { day: "Jum", systolic: 136, diastolic: 86 },
  { day: "Sab", systolic: 138, diastolic: 88 },
  { day: "Min", systolic: 141, diastolic: 89 },
  { day: "Sen", systolic: 150, diastolic: 93 },
  { day: "Sel", systolic: 154, diastolic: 95 },
  { day: "Rab", systolic: 152, diastolic: 94 },
];

export const calendarNotes: Record<number, CalendarNote> = {
  1: {
    kinds: ["terlewat"],
    text: "Metformin 19.00 terlewat. Dimas menelepon Ibu pukul 19.45 dan menandai obat atas nama Ibu.",
  },
  5: {
    kinds: ["kontrol"],
    text: "Kontrol rutin ke Puskesmas pukul 09.00. Diantar Dimas. Bawa ringkasan tensi 2 minggu terakhir.",
  },
  14: {
    kinds: ["stok"],
    text: "Stok Metformin diperkirakan habis. Tebus resep sebelum tanggal ini.",
  },
  19: {
    kinds: ["kontrol"],
    text: "Kontrol ke dokter penyakit dalam pukul 10.00. Pendamping belum dipesan.",
  },
};

export const WEEKDAYS = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];

/** 1 Desember 2026 jatuh pada hari Selasa (index 1 jika Senin = 0). */
export const DEC_FIRST_WEEKDAY = 1;
export const DAYS_IN_MONTH = 31;
