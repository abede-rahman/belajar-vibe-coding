# Planning: Inisialisasi Project Bun + Elysia + Drizzle + PostgreSQL

Dokumen ini berisi panduan tingkat tinggi (high-level planning) untuk menginisialisasi project baru di repositori ini. Target implementasi adalah membuat REST API menggunakan Bun, Elysia, Drizzle ORM, dan PostgreSQL.

---

## Langkah 1: Inisialisasi Project & Environment dengan Bun
- Inisialisasi project baru menggunakan runtime **Bun** (`bun init`).
- Konfigurasi file `.gitignore` untuk mengabaikan folder `node_modules`, file environment `.env`, dan folder build target.
- Buat file `.env` dan `.env.example` untuk konfigurasi koneksi database PostgreSQL (host, port, user, password, database name).

## Langkah 2: Instalasi Dependency
Instal library utama yang dibutuhkan oleh project:
- **Web Framework**: `elysia`
- **ORM & Database Driver**: `drizzle-orm` dan driver PostgreSQL (misal: `postgres` atau `pg`).
- **Development Tooling**: `drizzle-kit` (untuk migrasi database) dan `@types/pg` (jika menggunakan TypeScript/driver pg).

## Langkah 3: Setup Konfigurasi Database & Drizzle
- Buat folder khusus untuk database (misalnya `src/db/`).
- Buat konfigurasi **Drizzle** (`drizzle.config.ts`) untuk menentukan lokasi skema database dan folder output hasil migrasi (misal: `./drizzle`).
- Buat koneksi database utama dengan menghubungkan driver PostgreSQL ke Drizzle ORM menggunakan environment variable dari `.env`.

## Langkah 4: Desain Skema Database & Migrasi
- Buat skema database awal (misalnya tabel `users` atau tabel sampel lainnya) menggunakan sintaks TypeScript dari `drizzle-orm/pg-core`.
- Generate file migrasi pertama menggunakan `drizzle-kit generate`.
- Jalankan migrasi ke database PostgreSQL lokal menggunakan `drizzle-kit migrate` atau `bun run`.

## Langkah 5: Setup Elysia Server & Route Utama
- Buat server Elysia sederhana pada file entry point (misalnya `src/index.ts`).
- Pastikan server berjalan di port tertentu (misal: 3000) dan dapat membaca environment variable.
- Implementasikan endpoint sederhana (misalnya GET `/` atau GET `/health`) untuk memverifikasi server berjalan dengan baik.
- Hubungkan instance database Drizzle ke dalam context Elysia (bisa menggunakan decorator/plugin) agar siap digunakan di layer routing berikutnya.

## Langkah 6: Verifikasi & Pengujian Awal
- Jalankan project menggunakan perintah development Bun (`bun --watch src/index.ts`).
- Lakukan request uji coba ke server Elysia untuk memastikan respon HTTP berhasil.
- Lakukan query sederhana ke database melalui Drizzle (misalnya select data atau insert data sampel) untuk memverifikasi koneksi database terhubung dengan aman.
