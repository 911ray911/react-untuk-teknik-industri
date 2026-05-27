# Bab 02 – Monitor Status Mesin

Aplikasi React untuk memonitor status mesin di lantai produksi. Menampilkan 4 mesin
dengan informasi nama, status, suhu, dan utilisasi dalam bentuk kartu dengan kode warna.

## Fitur

- Menampilkan 4 kartu mesin dengan border berwarna (hijau = aktif, merah = berhenti, kuning = maintenance)
- Tombol untuk mengganti status mesin secara siklik
- Data diambil dari JSON Server backend

## Cara Menjalankan

### 1. Install dependensi

```bash
npm install
```

### 2. Jalankan JSON Server (backend mock)

```bash
npx json-server --watch db.json --port 3001
```

Server berjalan di http://localhost:3001. Endpoint: `/mesin`

### 3. Jalankan aplikasi React (di terminal terpisah)

```bash
npm run dev
```

Buka http://localhost:5173 di browser.

## Struktur Proyek

```
bab-02-monitor-mesin/
├── db.json               # Data mock untuk JSON Server
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx          # Entry point
    ├── App.jsx           # Komponen utama, fetch data & toggle status
    ├── App.css           # Styling layout utama
    ├── index.css         # Reset & base styles
    └── components/
        ├── KartuMesin.jsx   # Komponen kartu mesin
        └── KartuMesin.css   # Styling kartu mesin
```

## Data `db.json`

```json
{
  "mesin": [
    { "id": 1, "nama": "CNC-01",       "status": "aktif",       "suhu": 62,  "utilisasi": 87 },
    { "id": 2, "nama": "Injection-03",  "status": "aktif",       "suhu": 185, "utilisasi": 74 },
    { "id": 3, "nama": "Press-02",      "status": "berhenti",    "suhu": 35,  "utilisasi": 0  },
    { "id": 4, "nama": "Conveyor-A",    "status": "maintenance", "suhu": 48,  "utilisasi": 0  }
  ]
}
```
