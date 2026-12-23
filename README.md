# WarungKu - F&B E-Commerce

Aplikasi pemesanan makanan dan minuman dengan Next.js App Router dan Supabase.
Pengunjung bisa melihat produk, mengelola keranjang, checkout, dan melihat
riwayat pesanan. Admin mengelola produk dan pesanan dari dashboard.

Live demo: https://fnb-store.vercel.app

## Fitur

- Daftar produk dengan pencarian dan filter kategori
- Keranjang belanja persisten dengan Zustand (`lib/store.js`)
- Autentikasi pengguna: register, login, logout
- Checkout dengan ringkasan pesanan
- Riwayat pesanan pengguna
- Dashboard admin untuk pesanan dan produk, termasuk upload gambar
- Akses berbasis peran: admin dan pengguna

## Tech Stack

- Next.js 14 (App Router)
- React 18
- Tailwind CSS 3
- Supabase (PostgreSQL, Auth, Storage)
- Zustand untuk state keranjang

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Environment Variables

Buat file `.env.local` dengan isi:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
NEXT_PUBLIC_ADMIN_EMAIL=your_admin_email
```

## Tes dan Build

```bash
npm test
npm run lint
npm run build
```

Tes memakai `node:test` bawaan Node.js dan memeriksa logika keranjang di
`lib/store.js`: tambah item, penggabungan kuantitas, total harga, dan hapus
item. CI di `.github/workflows/ci.yml` menjalankan tes, lint, dan build dengan
environment Supabase placeholder pada setiap push dan pull request.

## Struktur

- `app/(auth)/` - halaman login dan register
- `app/(shop)/` - produk, keranjang, checkout, pesanan
- `app/admin/` - dashboard dan kelola produk
- `components/` - Navbar, ProductCard, CartItem
- `lib/` - klien Supabase dan store keranjang
- `tests/` - tes store keranjang

## License

MIT. Lihat file [LICENSE](LICENSE).
