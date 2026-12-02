# TemanOrtu — Prototype (Next.js + TypeScript)

Prototipe aplikasi pendamping lansia: pengingat obat, kalender, saran kesehatan, tim keluarga (gratis 2 anggota, anggota ke-3 harus Pro), dan Mode Lansia.

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Di laptop tampil dalam bingkai HP; di HP tampil layar penuh.

## Struktur

```
app/
  layout.tsx          # root layout + metadata
  page.tsx            # halaman utama → <TemanOrtuApp />
  globals.css         # warna hijau, tipografi, semua class komponen
components/
  TemanOrtuApp.tsx    # bingkai HP + pindah layar + toast
  BottomNav.tsx       # navigasi bawah mode keluarga
  Icons.tsx           # ikon SVG (tanpa library)
  screens/
    Onboarding.tsx    # pilih peran: keluarga / orang tua
    Beranda.tsx       # strip tanggal, progres dosis, jadwal hari ini, peringatan
    Kalender.tsx      # kalender bulanan + status per hari + obat aktif
    Kesehatan.tsx     # grafik tensi, saran ke dokter, tips minum obat
    Keluarga.tsx      # anggota, batas paket gratis, pembagian tugas
    Pro.tsx           # perbandingan paket + pilih bulanan/tahunan
    ModeLansia.tsx    # tombol besar "Sudah diminum", suara, telepon, SOS
    Pendamping.tsx    # pilih jadwal kontrol + pendamping, durasi, total biaya
  forms/
    TambahObatSheet.tsx   # nama, dosis, 1–3× sehari, jam, aturan makan, stok
    CatatTensiSheet.tsx   # sistolik/diastolik + peringatan batas dokter & darurat
    BuatJanjiSheet.tsx    # faskes, tanggal, jam, keperluan, siapa yang mengantar
  Sheet.tsx           # bottom sheet (dipakai semua form)
lib/
  types.ts            # tipe data
  data.ts             # data contoh + konstanta (FREE_MEMBER_LIMIT, batas tensi, harga)
  health.ts           # aturan saran tensi, progres dosis, cek boleh undang
  useAppState.ts      # state prototipe (ganti dengan API/database di produksi)
```

## Aturan penting di kode

- `FREE_MEMBER_LIMIT = 2` di `lib/data.ts`. Kalau anggota sudah 2 dan belum Pro, tombol undang membuka halaman Pro.
- Saran ke dokter muncul kalau tensi 3 hari terakhir di atas batas dokter (`bloodPressureAlert` di `lib/health.ts`). Ini aturan sederhana, bukan diagnosis, dan aplikasi tidak pernah menyarankan mengubah dosis.
- Tombol speaker di Mode Lansia memakai Web Speech API (`id-ID`).

## Langkah berikutnya (di luar prototipe)

- Login dan database (mis. Supabase/Firebase) untuk profil, obat, dan anggota.
- Push notification untuk pengingat obat dan notifikasi dosis terlewat.
- Integrasi pemesanan pendamping dengan mitra/yayasan sungguhan dan pembayaran.
- Pembayaran Pro (mis. Midtrans/Xendit).
