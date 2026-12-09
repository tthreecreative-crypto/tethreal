# te.threal planner — panduan pasang di Vercel + domain sendiri

Isi folder:

| File | Gunanya |
|---|---|
| `index.html` | Tampilan website (beranda, login, daftar, planner) |
| `app.js` | Semua logika: akun, persetujuan admin, kalender, kanban, Google |
| `config.js` | **Satu-satunya file yang perlu Anda isi** (3 nilai) |
| `supabase.sql` | Skrip database, dijalankan sekali di Supabase |

Pengunjung pertama kali melihat **beranda** te.threal, lalu klik **Masuk** atau **Buat akun**. Cara kerjanya: orang **Daftar** → akunnya berstatus *Menunggu* → Anda (admin) klik **Setujui** di menu **Pengguna** → baru dia bisa memakai planner. Aturan ini dijaga di database (Row Level Security), jadi tidak bisa diakali dari browser. Data tiap orang terpisah; orang lain tidak bisa melihatnya.

---

## Langkah 1 — Supabase (akun & database)

1. Daftar di https://supabase.com → **New project**. Region: **Southeast Asia (Singapore)**. Simpan password database di tempat aman.
2. Buka **SQL Editor** → **New query** → tempel seluruh isi `supabase.sql` → **Run**.
3. Buka **Project Settings → API** (atau **API Keys**). Salin:
   - **Project URL** → isi `SUPABASE_URL` di `config.js`
   - **anon public key** (di versi baru disebut **publishable key**) → isi `SUPABASE_ANON_KEY`
   - Jangan pernah memakai `service_role` / secret key di website.
4. Buka **Authentication → URL Configuration**:
   - **Site URL**: `https://domainanda.com`
   - **Redirect URLs**: tambahkan `https://domainanda.com` dan alamat Vercel Anda (mis. `https://te-threal-planner.vercel.app`).
5. (Opsional) **Authentication → Sign In / Providers → Email**: biarkan *Confirm email* menyala supaya pendaftar wajib konfirmasi email.

## Langkah 2 — Google Cloud (untuk Google Calendar & Drive)

1. Buka https://console.cloud.google.com → buat project baru, mis. `te-threal-planner`.
2. **APIs & Services → Library** → aktifkan **Google Calendar API** dan **Google Drive API**.
3. **Google Auth Platform / OAuth consent screen**:
   - User type: **External**, status: **Testing**.
   - Isi nama aplikasi, email dukungan.
   - **Data access / Scopes**: tambahkan `.../auth/calendar.events` dan `.../auth/drive.file`.
   - **Audience / Test users**: masukkan email Google setiap orang yang boleh menyambungkan Google (maks. 100).
4. **Credentials → Create credentials → OAuth client ID** → tipe **Web application**:
   - **Authorized JavaScript origins**: `https://domainanda.com` dan `https://te-threal-planner.vercel.app` (alamat Vercel Anda).
   - Salin **Client ID** → isi `GOOGLE_CLIENT_ID` di `config.js`.

Catatan mode Testing: Google akan menampilkan peringatan "aplikasi belum diverifikasi" (klik *Lanjutkan*), dan izin dari test user kedaluwarsa setelah 7 hari, jadi sesekali perlu klik **Hubungkan Google** lagi. Untuk dibuka ke publik, aplikasi perlu diverifikasi Google.

## Langkah 3 — Upload ke GitHub

1. Daftar/masuk https://github.com → **New repository** → nama `te-threal-planner` → *Private* boleh → **Create**.
2. Klik **uploading an existing file** → seret keempat file (`index.html`, `app.js`, `config.js`, `supabase.sql`, boleh juga README) → **Commit changes**.

## Langkah 4 — Deploy di Vercel

1. Masuk https://vercel.com dengan akun GitHub → **Add New → Project** → pilih repo `te-threal-planner` → **Import**.
2. Framework Preset: **Other**. Build command & output: biarkan kosong.
3. **Deploy**. Setelah selesai Anda dapat alamat seperti `https://te-threal-planner.vercel.app`.
4. Setiap kali Anda mengubah file di GitHub, Vercel otomatis memperbarui website.

## Langkah 5 — Pasang domain Anda

1. Di Vercel: project → **Settings → Domains** → ketik `domainanda.com` → **Add** (tambahkan juga `www.domainanda.com`).
2. Vercel menampilkan record DNS yang harus dibuat. Di panel tempat Anda membeli domain (Niagahoster, Rumahweb, Cloudflare, GoDaddy, dll.) → menu DNS:
   - Record **A**, nama `@`, nilai **sesuai yang ditampilkan Vercel** (biasanya `76.76.21.21`). Hapus record A lama untuk `@`.
   - Record **CNAME**, nama `www`, nilai **persis seperti di kartu domain Vercel**.
3. Tunggu beberapa menit sampai beberapa jam. SSL (https) dipasang otomatis oleh Vercel.
4. Kembali ke Supabase (Langkah 1.4) dan Google Cloud (Langkah 2.4): pastikan domain ini sudah dimasukkan.

## Langkah 6 — Jadikan diri Anda admin

1. Buka website Anda → **Daftar** dengan email Anda → konfirmasi email.
2. Di Supabase **SQL Editor**, jalankan (ganti emailnya):
   ```sql
   update public.profiles set status = 'approved', is_admin = true where email = 'emailanda@contoh.com';
   ```
3. Masuk lagi. Menu **Pengguna** muncul di sidebar: di sana Anda menyetujui, menolak, atau mencabut akses orang lain.

---

## Yang perlu diketahui

- **Supabase gratis tertidur jika sepi.** Proyek gratis dijeda jika tidak ada aktivitas database selama seminggu. Supabase mengirim email peringatan dulu; buka dashboard Supabase atau pakai planner untuk mencegahnya, dan proyek yang terjeda bisa dipulihkan dari dashboard.
- **Vercel Hobby (gratis) hanya untuk pemakaian non-komersial.** Jika planner ini dijual atau dipakai untuk bisnis berbayar, pindah ke paket Pro.
- **Fitur AI (caption & ide) tidak ikut** di versi mandiri ini, karena memerlukan API berbayar dan server. Bisa ditambahkan nanti.
- **Master file Drive** bernama `te-threal-planner-master.json`. Dengan izin `drive.file`, planner hanya bisa melihat file yang dibuatnya sendiri, bukan seluruh Drive Anda.
- Data juga tersimpan sementara di browser masing-masing orang, jadi tetap bisa dibuka saat koneksi ke server terputus sebentar.
