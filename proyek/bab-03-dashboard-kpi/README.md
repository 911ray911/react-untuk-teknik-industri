# Bab 03 – Dashboard KPI Produksi

Dashboard lengkap untuk memantau Key Performance Indicators (KPI) lini produksi.
Dibangun dengan React, Recharts, dan JSON Server.

## Fitur

- **3 Kartu KPI** — OEE, Throughput, Defect Rate dengan indikator warna threshold
- **Grafik Tren OEE** — Line chart 7 hari terakhir (Recharts)
- **Grafik Throughput per Mesin** — Bar chart dengan kode warna (Recharts)
- **Tabel Defect Log** — Data defect terbaru dengan badge status
- **Custom Hook `useAPI`** — Fetching data dengan polling otomatis 30 detik
- **Utility `thresholds`** — Evaluasi KPI terhadap ambang batas

## Cara Menjalankan

### 1. Install dependensi

```bash
npm install
```

### 2. Jalankan JSON Server (backend mock)

```bash
npx json-server --watch db.json --port 3001
```

Server berjalan di http://localhost:3001. Endpoint:
- `/ringkasan`
- `/trendOEE`
- `/throughputMesin`
- `/defectLog`

### 3. Jalankan aplikasi React (di terminal terpisah)

```bash
npm run dev
```

Buka http://localhost:5173 di browser.

## Struktur Proyek

```
bab-03-dashboard-kpi/
├── db.json
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx              # Entry point
    ├── App.jsx               # Root component
    ├── App.css
    ├── index.css
    ├── hooks/
    │   └── useAPI.js         # Custom hook: fetch + polling 30s
    ├── utils/
    │   └── thresholds.js     # Threshold eval & color utils
    └── components/
        ├── Dashboard.jsx     # Layout utama dashboard
        ├── Dashboard.css
        ├── KartuKPI.jsx      # Kartu indikator KPI
        ├── KartuKPI.css
        ├── GrafikTrenOEE.jsx # Line chart OEE (Recharts)
        ├── GrafikThroughput.jsx  # Bar chart throughput (Recharts)
        ├── TabelDefect.jsx   # Tabel log defect
        └── TabelDefect.css
```

## Threshold KPI

| KPI         | Baik        | Peringatan | Kritis    |
|-------------|-------------|------------|-----------|
| OEE         | ≥ 85%       | 70–85%     | < 70%     |
| Throughput  | ≥ 120 u/jam | 80–120     | < 80      |
| Defect Rate | ≤ 3%        | 3–5%       | > 5%      |
