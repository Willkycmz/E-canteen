# Master Design & System Specification

## E-Canteen Unpam Viktor (PWA-Based Campus Food Court System)

---

| Document Detail | Information |
| :--- | :--- |
| **Product Name** | E-Canteen Unpam Viktor |
| **Target Platform** | Progressive Web App (PWA) - iOS / Android / Desktop |
| **Development Method** | Rapid Application Development (RAD) |
| **Tech Stack** | Next.js 16 (App Router), Tailwind CSS v4, Serwist, Supabase (PostgreSQL), TanStack Query, Zustand |
| **Target Audience** | Civitas Akademika Unpam (Mahasiswa, Dosen, Tendik), Mitra Kantin (Owner & Kasir), Admin Kantin |
| **Status** | Updated Specification (Multi-User & Auth Ready) |

---

## 1. Executive Summary, Objectives & RAD

### 1.1 Visi & Objective Utama
E-Canteen Unpam Viktor adalah platform pemesanan makanan dan minuman digital berbasis *Progressive Web App* (PWA) yang *lightweight*, instan diakses, dan responsif untuk mengatasi kemacetan antrean pada operasional gedung kantin baru Universitas Pamulang (Unpam) Kampus Viktor di bawah naungan Yayasan Sasmita Jaya.

### 1.2 Key Performance Indicators (KPIs)
* **Reduction in Wait Time:** Mengurangi rerata waktu tunggu pemesanan dari 15–20 menit menjadi $< 5$ menit (proses ambil langsung tanpa antre).
* **Order Accuracy:** Mencapai tingkat akurasi pesanan $\ge 98\%$ dengan mengeliminasi kesalahan pencatatan manual.
* **App Performance:**
  * Time to First Byte (TTFB) $< 600\text{ ms}$
  * First Contentful Paint (FCP) $< 1.2\text{s}$
  * PWA Score pada Google Lighthouse $\ge 90$
* **Tenant Adoption:** Minimum $90\%$ mitra kantin di gedung kantin baru Unpam Viktor beralih menggunakan *Kitchen Display Board* E-Canteen dalam 1 bulan pertama rilis.

### 1.3 Kerangka Pengembangan: Rapid Application Development (RAD)

```
+--------------------+-----------------------------------------------------+-----------------+
| Tahapan RAD        | Fokus Kegiatan & Deliverables                       | Estimasi Durasi |
+--------------------+-----------------------------------------------------+-----------------+
| Phase 1:           | - Analisis kebutuhan kantin baru Unpam Viktor.      | Minggu 1        |
| Requirements       | - Finalisasi spesifikasi Tech Stack & skema DB.     |                 |
| Planning           | - Wawancara awal perwakilan tenant & mahasiswa.     |                 |
+--------------------+-----------------------------------------------------+-----------------+
| Phase 2:           | - Desain High-Fidelity UI/UX Tailwind CSS.          | Minggu 2        |
| User Design        | - Prototyping interaktif alur Checkout & Kasir.     |                 |
| (Iterative)        | - Review & umpan balik bersama mitra kantin.        |                 |
+--------------------+-----------------------------------------------------+-----------------+
| Phase 3:           | - Setup Supabase (DB, Auth, Realtime, RLS).         | Minggu 3 - 4    |
| Construction       | - Pengodingan PWA Next.js + Serwist Service Worker. |                 |
|                    | - Integrasi TanStack Query & Zustand.               |                 |
+--------------------+-----------------------------------------------------+-----------------+
| Phase 4:           | - Uji coba beban & sinyal di gedung kantin baru.    | Minggu 5        |
| Cutover            | - Pelatihan pengoperasian dashboard tenant.         |                 |
|                    | - Peluncuran resmi (Go-Live).                       |                 |
+--------------------+-----------------------------------------------------+-----------------+
```

---

## 2. User Personas, Roles & Multi-User Access Matrix

### 2.1 User Personas

#### Pembeli (Mahasiswa / Dosen / Tendik)
* **Profil:** Civitas akademika Unpam Viktor dengan waktu istirahat terbatas (30–45 menit).
* **Pain Points:** Harus berdesakan di depan stan, sering kehabisan stok menu setelah mengantre, dan enggan mengunduh aplikasi native karena keterbatasan penyimpanan HP.
* **User Stories:**
  * Melihat menu **Ready** atau **Habis** secara *real-time* sebelum mendatangi stan.
  * Menginstal aplikasi langsung dari browser (PWA) tanpa Play Store / App Store.
  * Menerima notifikasi *Web Push* dan getaran saat makanan siap diambil.

#### Mitra Kantin / Tenant (Owner & Kasir/Staff)
* **Profil:** Pemilik kios dan operator/kasir yang bertugas di gedung kantin baru Unpam Viktor.
* **Pain Points:** Kewalahan menangani pesanan lisan dan kembalian saat jam sibuk, serta pencatatan nota manual rawan hilang.
* **User Stories:**
  * Menggunakan *Kitchen Display Board* yang memperbarui pesanan secara otomatis tanpa refresh.
  * Mengizinkan lebih dari satu akun (Owner + Kasir shift pagi/siang) mengelola stan yang sama secara bersamaan.
  * Mengubah status stok menu (*Out of Stock*) atau buka/tutup kios dengan 1 klik.

### 2.2 Role-Based Access Control (RBAC) & Multi-User Tenant

```
               +----------------------------------+
               |        Aktor / Role Utama        |
               +----------------------------------+
                                |
        +-----------------------+-----------------------+
        |                       |                       |
        v                       v                       v
+---------------+       +---------------+       +---------------+
|    PEMBELI    |       |    TENANT     |       | ADMIN KANTIN  |
|   (`buyer`)   |       |  (`tenant`)   |       |   (`admin`)   |
+---------------+       +---------------+       +---------------+
                                |
                    +-----------+-----------+
                    |                       |
                    v                       v
            +---------------+       +---------------+
            |  Owner Kios   |       |  Kasir/Staff  |
            |   (`owner`)   |       |  (`cashier`)  |
            +---------------+       +---------------+
```

| Role Global | Sub-Role (`tenant_staff`) | Hak Akses & Deskripsi |
| :--- | :--- | :--- |
| **`buyer`** | - | Menjelajah katalog, memesan menu, memilih *dine-in*/*takeaway*, mengunggah bukti bayar QRIS / memilih tunai, dan memantau status pesanan milik sendiri. |
| **`tenant`** | `owner` | Akses penuh ke kios miliknya: *Kitchen Display*, verifikasi/tolak QRIS, toggle stok menu & status buka/tutup kios, laporan omzet, serta menambah/menghapus akun kasir (`cashier`). |
| **`tenant`** | `cashier` | Akses operasional harian kios: *Kitchen Display*, proses pesanan, verifikasi/tolak pembayaran, dan toggle ketersediaan menu (`is_available`). Tidak dapat mengubah pengaturan QRIS/keuangan atau menghapus kios. |
| **`admin`** | - | Pengelola fasilitas kampus / Yayasan Sasmita Jaya. Mendaftarkan akun tenant baru, alokasi nomor stan/kios, monitoring total transaksi gedung kantin, serta audit sistem. |

### 2.3 Authentication & Onboarding Flows (Multi-User)
1. **Metode Autentikasi:**
   * **Pembeli (`buyer`):** Registrasi mandiri (*self-register*) menggunakan **Email & Password** (atau Google OAuth opsional) dengan kelengkapan profil **Nama Lengkap**, **NIM/NIP**, dan **Nomor WhatsApp**.
   * **Tenant (`tenant`) & Admin (`admin`):** **Tidak tersedia registrasi publik.** Akun `tenant` (`owner`) dibuat/di-invite oleh `admin`, sedangkan akun `cashier` dapat ditambahkan oleh `owner` kios atau `admin`.
2. **Guest Browsing vs Login Checkout:**
   * Pengunjung dapat melihat daftar stan dan menu tanpa login terlebih dahulu (*guest browsing*).
   * Saat melakukan checkout (atau mengakses riwayat pesanan), sistem mengarahkan ke halaman `/login` dengan parameter `?redirect=` agar konteks keranjang belanja tetap terjaga.
3. **Route Guarding (Next.js 16 `proxy.ts`):**
   * Rute `/kds/*` hanya dapat diakses oleh sesi dengan role `tenant` (atau `admin` untuk inspeksi).
   * Rute `/admin/*` hanya dapat diakses oleh sesi dengan role `admin`.
   * Pengguna yang sudah login dan mengakses `/login` atau `/register` otomatis diarahkan ke halaman utama sesuai rolenya (`/` untuk buyer, `/kds` untuk tenant, `/admin` untuk admin).

---

## 3. Functional Requirements (FR)

### 3.1 Module 1: Authentication, Multi-User & Profile (FR-AUTH)

| ID | Feature Name | Description | Priority |
| :--- | :--- | :--- | :--- |
| **FR-AUTH-01** | Multi-Role Login | Pengguna masuk menggunakan Email & Password (serta opsi demo switcher pada fase prototipe). Role dibaca dari `profiles.role` dan relasi `tenant_staff`. | **P0 (Must)** |
| **FR-AUTH-02** | Buyer Self-Register & Profile | Mahasiswa/Dosen mendaftar mandiri dengan Nama, Email, NIM/NIP, dan WhatsApp. Trigger DB otomatis membuat baris `profiles`. | **P0 (Must)** |
| **FR-AUTH-03** | Tenant Multi-User Staff | Pemilik kios (`owner`) atau `admin` dapat menautkan akun kasir (`cashier`) ke kios yang sama melalui tabel `tenant_staff`. | **P0 (Must)** |
| **FR-AUTH-04** | Auth Persistence & Route Guard | Sesi disimpan via HTTP Cookie / Supabase SSR Cookies dan dijaga oleh Next.js 16 `proxy.ts` per role. | **P0 (Must)** |

### 3.2 Module 2: Catalog & Store Discovery (FR-CAT)

| ID | Feature Name | Description | Priority |
| :--- | :--- | :--- | :--- |
| **FR-CAT-01** | Tenant Directory | Menampilkan daftar kios berdasarkan nomor stan (misal: `A-01`, `B-03`) beserta indikator buka/tutup (`is_open`). | **P0 (Must)** |
| **FR-CAT-02** | Menu Categorization | Filter menu berdasarkan `Makanan Utama` (`food`), `Minuman` (`beverage`), dan `Cemilan` (`snack`). | **P0 (Must)** |
| **FR-CAT-03** | Realtime Availability | Menu dengan `is_available = false` atau stan dengan `is_open = false` otomatis nonaktif dan tidak bisa di-checkout. | **P0 (Must)** |
| **FR-CAT-04** | Fast Search | Pencarian instan nama menu/stan menggunakan TanStack Query client-side caching. | **P1 (Should)** |

### 3.3 Module 3: Cart, Order & Payment (FR-ORD)

| ID | Feature Name | Description | Priority |
| :--- | :--- | :--- | :--- |
| **FR-ORD-01** | Cart Management | Tambah/kurang porsi dan catatan khusus per item (`order_items.notes`). State dikelola Zustand (`localStorage`). | **P0 (Must)** |
| **FR-ORD-02** | Single-Tenant / Split Order Rule | Kebijakan keranjang: 1 transaksi dipecah otomatis per `tenant_id` (atau dibatasi 1 stan per checkout) agar nomor antrean tiap kios tetap independen. | **P0 (Must)** |
| **FR-ORD-03** | Order Type Selection | Memilih opsi `dine_in` (dengan nomor meja opsional) atau `takeaway`. | **P0 (Must)** |
| **FR-ORD-04** | QRIS & Cash Payment | Upload bukti bayar untuk QRIS statis tenant, atau memilih Tunai di Kasir. | **P0 (Must)** |
| **FR-ORD-05** | Digital Queue & Anti-Fiktif | Generasi atomik `order_code` (contoh: `V-089`), batas maks. 2 pesanan aktif `unpaid` per buyer, dan auto-cancel setelah 15 menit jika belum dibayar/dikonfirmasi. | **P0 (Must)** |

### 3.4 Module 4: Realtime Order Tracking & Notifications (FR-TRK)

| ID | Feature Name | Description | Priority |
| :--- | :--- | :--- | :--- |
| **FR-TRK-01** | Realtime Status Badge | Pembeli melihat perubahan status live: `pending` → `processing` → `ready` → `completed` (atau `cancelled`). | **P0 (Must)** |
| **FR-TRK-02** | Web Push Notification | Notifikasi PWA muncul saat status pesanan menjadi `ready` menggunakan subscription di tabel `push_subscriptions`. | **P1 (Should)** |
| **FR-TRK-03** | Vibration Feedback | Efek getar perangkat saat status pesanan berubah menjadi `ready`. | **P2 (Nice)** |

### 3.5 Module 5: Tenant Kitchen Display System (FR-KDS)

| ID | Feature Name | Description | Priority |
| :--- | :--- | :--- | :--- |
| **FR-KDS-01** | Live Order Board | Kanban 3 kolom (`Pesanan Masuk`, `Diproses`, `Siap Ambil`) yang diperbarui via Supabase Realtime. | **P0 (Must)** |
| **FR-KDS-02** | Payment Verification & Reject | Tenant dapat menyetujui atau menolak bukti transfer QRIS yang tidak valid beserta alasan penolakan. | **P0 (Must)** |
| **FR-KDS-03** | One-Tap Menu & Store Toggle | Switch on/off ketersediaan menu (`is_available`) dan status buka/tutup kios (`is_open`) dalam 1 klik. | **P0 (Must)** |
| **FR-KDS-04** | Sound Alert & Daily Summary | Suara notifikasi saat pesanan baru masuk, serta rekap omzet dan porsi terjual harian. | **P1 (Should)** |

### 3.6 Module 6: Super Admin Management (FR-ADM)

| ID | Feature Name | Description | Priority |
| :--- | :--- | :--- | :--- |
| **FR-ADM-01** | Tenant & Staff Provisioning | Mendaftarkan akun tenant baru, menetapkan nomor kios, dan mengelola akses `tenant_staff`. | **P0 (Must)** |
| **FR-ADM-02** | Analytics Dashboard | Monitoring total volume transaksi harian gedung kantin, durasi penyajian rata-rata, dan *peak hours*. | **P2 (Nice)** |

---

## 4. Application Architecture & Sitemap (Next.js 16 App Router)

### 4.1 Tech Stack & Data Flow
* **Frontend:** `Next.js 16` (App Router + `proxy.ts`), `Tailwind CSS v4`, `Zustand` (cart & client state), `TanStack Query` (`staleTime: 10000` ms).
* **PWA:** `Serwist` + `app/manifest.ts` + `/offline` fallback page.
* **Backend:** `Supabase` (PostgreSQL, Auth, Realtime WebSocket, Storage, RLS).

### 4.2 Route & Page Structure

| Route | Akses / Role | Fungsi Utama |
| :--- | :--- | :--- |
| `/` | Public / `buyer` | Landing page, katalog stan & menu, serta drawer keranjang & antrean. |
| `/login` | Public (Guest) | Halaman login multi-user (Pembeli, Mitra Kantin, Admin). |
| `/register` | Public (Guest) | Halaman pendaftaran mandiri khusus Pembeli (Mahasiswa/Dosen/Tendik). |
| `/orders` | `buyer` (Protected) | Riwayat & pelacakan pesanan aktif pembeli. |
| `/kds` | `tenant` (Protected) | *Kitchen Display System* (Kanban pesanan masuk, diproses, siap ambil) & toggle stok. |
| `/kds/staff` | `tenant` (`owner`) | Manajemen akun kasir/staff pada kios terkait. |
| `/admin` | `admin` (Protected) | Dashboard Admin Kantin: provisioning tenant/kios & ringkasan transaksi kampus. |
| `/offline` | Public | Halaman fallback PWA saat koneksi internet terputus total. |

---

## 5. Database Schema, RLS & Storage Design

### 5.1 Entity Relationship Diagram (ERD)

```
+------------------+         +------------------+         +------------------+
|     profiles     |         |     tenants      |         |      menus       |
+------------------+         +------------------+         +------------------+
| id (PK, Auth FK) |<---+----| owner_id (FK)    |<--------| tenant_id (FK)   |
| full_name        |    |    | id (PK)          |         | id (PK)          |
| role             |    |    | booth_number     |         | name             |
| nim_nip          |    |    | name             |         | price            |
| phone_number     |    |    | is_open          |         | is_available     |
+------------------+    |    +------------------+         +------------------+
        ^               |             ^                            ^
        |               |             |                            |
        |    +----------+----+        |                            |
        |    | tenant_staff  |        |                            |
        |    +---------------+        |                            |
        +----| user_id (FK)  |        |                            |
        |    | tenant_id(FK)-+--------+                            |
        |    | staff_role    |        |                            |
        |    +---------------+        |                            |
        |                             |                            |
        |    +------------------------+-------------+              |
        |    |                orders                |              |
        |    +--------------------------------------+              |
        +----| buyer_id (FK)                        |              |
        |    | tenant_id (FK)                       |              |
        |    | order_code, total_amount             |              |
        |    | order_status, payment_status         |              |
        |    | confirmed_at, ready_at, completed_at |              |
        |    +--------------------------------------+              |
        |                             ^                            |
        |                             |                            |
+--------------------+       +-------------------------------------+
| push_subscriptions  |       |            order_items              |
+--------------------+       +-------------------------------------+
| id (PK)            |       | id (PK)                             |
| user_id (FK)       |       | order_id (FK -> orders.id)          |
| endpoint           |       | menu_id (FK -> menus.id)            |
| p256dh, auth       |       | quantity, unit_price, subtotal      |
+--------------------+       | notes                               |
                             +-------------------------------------+
```

### 5.2 Rincian Tabel PostgreSQL

#### 1. Tabel `profiles` + Trigger Auto-Create
```sql
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT NOT NULL,
  role TEXT CHECK (role IN ('buyer', 'tenant', 'admin')) DEFAULT 'buyer' NOT NULL,
  nim_nip TEXT,
  phone_number TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Trigger otomatis saat user mendaftar di auth.users
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, role, nim_nip, phone_number)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', 'Pengguna Unpam'),
    COALESCE(NEW.raw_user_meta_data->>'role', 'buyer'),
    NEW.raw_user_meta_data->>'nim_nip',
    NEW.raw_user_meta_data->>'phone_number'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

#### 2. Tabel `tenants` & `tenant_staff` (Multi-User Tenant)
```sql
CREATE TABLE public.tenants (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  owner_id UUID REFERENCES public.profiles(id) ON DELETE RESTRICT NOT NULL,
  booth_number TEXT NOT NULL UNIQUE, -- Contoh: 'A-01'
  name TEXT NOT NULL,
  description TEXT,
  is_open BOOLEAN DEFAULT TRUE,
  qris_image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE public.tenant_staff (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_id UUID REFERENCES public.tenants(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  staff_role TEXT CHECK (staff_role IN ('owner', 'cashier')) DEFAULT 'cashier' NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE (tenant_id, user_id)
);
```

#### 3. Tabel `menus`
```sql
CREATE TABLE public.menus (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_id UUID REFERENCES public.tenants(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  category TEXT CHECK (category IN ('food', 'beverage', 'snack')) NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  image_url TEXT,
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### 4. Tabel `orders` & `order_items`
```sql
CREATE TABLE public.orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_code VARCHAR(12) NOT NULL, -- Contoh: 'V-042' (di-generate atomik per hari)
  order_date DATE DEFAULT CURRENT_DATE NOT NULL,
  buyer_id UUID REFERENCES public.profiles(id) ON DELETE RESTRICT NOT NULL,
  tenant_id UUID REFERENCES public.tenants(id) ON DELETE RESTRICT NOT NULL,
  total_amount NUMERIC(10, 2) NOT NULL,
  order_type TEXT CHECK (order_type IN ('dine_in', 'takeaway')) DEFAULT 'dine_in',
  table_number TEXT,
  payment_method TEXT CHECK (payment_method IN ('qris', 'cash')) DEFAULT 'qris',
  payment_status TEXT CHECK (payment_status IN ('unpaid', 'pending_verification', 'paid', 'rejected')) DEFAULT 'unpaid',
  payment_proof_url TEXT,
  order_status TEXT CHECK (order_status IN ('pending', 'processing', 'ready', 'completed', 'cancelled')) DEFAULT 'pending',
  cancelled_by TEXT CHECK (cancelled_by IN ('buyer', 'tenant', 'system_timeout')),
  cancellation_reason TEXT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  confirmed_at TIMESTAMP WITH TIME ZONE,
  ready_at TIMESTAMP WITH TIME ZONE,
  completed_at TIMESTAMP WITH TIME ZONE,
  UNIQUE (tenant_id, order_date, order_code)
);

CREATE TABLE public.order_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE NOT NULL,
  menu_id UUID REFERENCES public.menus(id) ON DELETE RESTRICT NOT NULL,
  quantity INT NOT NULL CHECK (quantity > 0),
  unit_price NUMERIC(10, 2) NOT NULL,
  subtotal NUMERIC(10, 2) NOT NULL,
  notes TEXT
);
```

#### 5. Tabel `push_subscriptions` (Web Push PWA)
```sql
CREATE TABLE public.push_subscriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  endpoint TEXT NOT NULL UNIQUE,
  p256dh TEXT NOT NULL,
  auth TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 5.3 Row Level Security (RLS) Policies Matrix
* **`profiles`:** User hanya dapat membaca & mengubah profil miliknya sendiri (`auth.uid() = id`); `admin` dapat membaca semua profil.
* **`tenants` & `menus`:** Publik (`anon` & `authenticated`) dapat `SELECT`. Hanya `owner` atau `cashier` aktif di `tenant_staff` untuk `tenant_id` terkait (atau `admin`) yang dapat `INSERT`/`UPDATE`.
* **`orders` & `order_items`:**
  * `buyer` hanya dapat `SELECT`/`INSERT` pesanan dengan `buyer_id = auth.uid()`.
  * `tenant` (`owner` / `cashier` aktif di `tenant_staff`) hanya dapat `SELECT`/`UPDATE` pesanan dengan `tenant_id` miliknya.
  * `admin` dapat `SELECT` seluruh pesanan untuk analitik.
* **`push_subscriptions`:** User hanya dapat mengelola subscription miliknya sendiri (`user_id = auth.uid()`).

### 5.4 Supabase Storage Buckets
* `menu-images` (Public Read, Authenticated Tenant Write untuk kiosnya).
* `qris-codes` (Public Read, Owner/Admin Write).
* `payment-proofs` (Private Bucket: hanya `buyer` pengunggah, `tenant_staff` kios tujuan, dan `admin` yang dapat membaca).

### 5.5 Scheduled Jobs (Auto-Cancel 15 Menit)
* Menggunakan `pg_cron` (atau Supabase Edge Function terjadwal setiap 1–5 menit) untuk membatalkan pesanan dengan `payment_status = 'unpaid'` dan `order_status = 'pending'` yang melewati `NOW() - INTERVAL '15 minutes'`, dengan mengisi `order_status = 'cancelled'`, `cancelled_by = 'system_timeout'`, dan `cancellation_reason = 'Melewati batas waktu pembayaran 15 menit'`.

---

## 6. Non-Functional Requirements (NFR) & PWA Spec

### 6.1 Performance & Caching
* **Static Rendering (SSG/ISR):** Halaman awal katalog tenant menggunakan Static Generation agar mampu menangani hingga 1.000 pengguna bersamaan saat jam istirahat.
* **Data Fetching:** TanStack Query dikonfigurasi dengan `staleTime: 10000` ms untuk meminimalkan *network request* berulang.

### 6.2 Progressive Web App (PWA)
* **Service Worker (`Serwist`):** Strategi *Network First, Fallback to Cache* untuk data menu, dan *Cache First* untuk aset gambar dan font.
* **Offline Fallback:** Halaman `/offline` ditampilkan saat koneksi internet terputus total.
* **Manifest:** Mendukung tampilan *standalone* tanpa address bar browser.

### 6.3 UI/UX Guidelines
* **Design System:** Warm editorial campus palette (`#F5F1EB` background, `#1C1C1C` charcoal primary, `#B85016` terracotta accent, `#FFFDF9` surface) dengan tipografi `Playfair Display` & `Plus Jakarta Sans`.
* **Touch-Friendly:** Tombol minimum `44px` untuk penggunaan satu tangan oleh pembeli maupun *2-tap workflow* di layar kasir tenant.

---

## 7. RAD Testing Matrix & Risk Mitigation

### 7.1 Skenario Pengujian RAD
1. **Iterasi 1 (UI/UX & Auth Flow):** Uji login multi-user (`buyer`, `tenant` owner/cashier, `admin`), keterbacaan menu, dan alur checkout oleh 10 mahasiswa Unpam Viktor.
2. **Iterasi 2 (Realtime Sync & Kitchen Board):** Simulasi pemesanan simultan pada 5 stan tenant untuk memastikan pesan masuk $\le 1$ detik via Supabase Realtime.
3. **Iterasi 3 (PWA & Offline Test):** Menguji ketahanan aplikasi saat sinyal seluler turun (*throttling 3G*) di area dalam gedung kantin baru Unpam Viktor.

### 7.2 Analysis Risks & Mitigation Strategy

| Potensi Risiko | Tingkat Risiko | Strategi Mitigasi |
| :--- | :--- | :--- |
| **Sinyal Lemah di Dalam Gedung Kantin** | Tinggi | PWA caching via Serwist menyimpan menu secara lokal; menyediakan QRIS statis di tiap meja. |
| **Pesanan Fiktif (Bayar Tunai tapi Tidak Diambil)** | Sedang | Pembatasan maksimal 2 pesanan aktif `unpaid` per akun pembeli; auto-cancel setelah 15 menit. |
| **Tenant Gagap Teknologi (Kurang Terbiasa App)** | Sedang | UI Kitchen Display dirancang dengan tombol besar (*touch-friendly*) dan alur kerja maksimal 2 sentuhan (*2-tap workflow*). |
| **Lonjakan Pengunjung pada Istirahat Siang** | Tinggi | Penggunaan Next.js App Router dengan caching statis dan database Supabase yang *auto-scalable*. |
| **Akses Silang / Kebocoran Data Antar Kios** | Tinggi | Penegakan RLS PostgreSQL + `tenant_staff` + Next.js `proxy.ts` route guarding. |
