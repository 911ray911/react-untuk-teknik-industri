# Bab 04 — Sistem Inventori Material

Proyek React untuk sistem manajemen inventori material di lini produksi teknik industri.

## Fitur

- **CRUD Lengkap**: Tambah, lihat, edit, dan hapus data material
- **Tabel Interaktif**: Sorting, filtering, dan pagination dengan TanStack Table
- **Validasi Form**: Menggunakan React Hook Form
- **Peringatan Stok Rendah**: Baris berwarna kuning saat stok ≤ minimum
- **Dashboard Statistik**: Total material, stok rendah, dan kondisi gudang
- **Modal Overlay**: Form add/edit dalam overlay modal

## Teknologi

- **React 18** + Vite
- **@tanstack/react-table** v8 — tabel dengan sorting, filter, pagination
- **react-hook-form** v7 — validasi form
- **json-server** — REST API mock backend

## Cara Menjalankan

```bash
# Install dependencies
npm install

# Terminal 1: Jalankan json-server (backend mock)
npm run server

# Terminal 2: Jalankan Vite dev server
npm run dev
```

Aplikasi berjalan di `http://localhost:5173` dengan proxy API ke json-server di port 3001.

## Struktur Proyek

```
bab-04-inventori/
├── index.html
├── package.json
├── vite.config.js
├── db.json                  # Data mock (18 material)
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    │   ├── HalamanInventori.jsx   # Halaman utama + stats
    │   ├── TabelInventori.jsx     # Tabel TanStack + filter + pagination
    │   └── FormMaterial.jsx       # Form modal add/edit
    └── hooks/
        └── useInventori.js        # Custom hook untuk CRUD API
```

## Data Material

Database mencakup 18 material realistis dari pabrik manufaktur:
- Bahan baku: plat baja, pipa galvanis, besi siku, plat aluminium
- Komponen: baut, mur, ring spring
- Bahan pembantu: cat epoxy, oli hidrolik, cat primer
- Pengemas: plastik PE, kardus, lakban
- Elektronik: motor listrik, MCB, kabel
- Peralatan: gergaji potong, sarung tangan safety
