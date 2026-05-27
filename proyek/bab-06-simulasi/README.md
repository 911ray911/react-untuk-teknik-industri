# Bab 06: Simulasi & Optimasi — Job Shop Scheduling Simulator

Aplikasi React untuk simulasi penjadwalan **Job Shop** dengan visualisasi **Gantt Chart** interaktif. Proyek ini mendemonstrasikan penggunaan **Web Worker** untuk menjalankan algoritma optimasi di background thread tanpa memblokir UI.

## 🎯 Fitur

- **Input Form**: Tambahkan job dengan nama, waktu proses, dan mesin yang ditugaskan
- **5 Job Contoh**: Data awal yang sudah di-load untuk langsung dicoba
- **Web Worker**: Algoritma penjadwalan berjalan di thread terpisah — UI tetap responsif
- **Algoritma SPT**: Shortest Processing Time — job terpendek diproses lebih dulu di tiap mesin
- **Gantt Chart SVG**: Visualisasi jadwal hasil optimasi dengan warna berbeda per job
- **Metrik**: Makespan, total job, dan utilisasi mesin ditampilkan setelah optimasi

## 🚀 Menjalankan Proyek

```bash
# Install dependencies
npm install

# Jalankan development server
npm run dev

# Build untuk production
npm run build

# Preview build
npm run preview
```

## 📁 Struktur Proyek

```
bab-06-simulasi/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx              # Entry point
    ├── App.jsx               # Komponen utama
    ├── index.css             # Styling global
    ├── components/
    │   ├── SimulatorJobShop.jsx  # Form input + kontrol
    │   └── GanttChart.jsx        # Visualisasi SVG Gantt Chart
    └── workers/
        └── scheduler.worker.js   # Web Worker (algoritma SPT)
```

## 🧠 Konsep Teknik Industri

| Konsep | Implementasi |
|--------|-------------|
| **Job Shop Scheduling** | Job dengan routing mesin berbeda, diproses sekuensial per mesin |
| **Dispatching Rule: SPT** | Job dengan processing time terpendek dikerjakan lebih dulu |
| **Makespan** | Total waktu penyelesaian seluruh job (C_max) |
| **Machine Utilization** | Persentase waktu mesin digunakan vs idle |
| **Gantt Chart** | Visualisasi standar untuk penjadwalan produksi |

## 🔧 Web Worker

File `src/workers/scheduler.worker.js` berjalan di thread terpisah. Ini memungkinkan:

- Algoritma komputasi intensif tidak memblokir UI
- User tetap bisa berinteraksi saat optimasi berjalan
- Pola yang sama bisa diterapkan untuk algoritma yang lebih kompleks (Genetic Algorithm, Simulated Annealing, dsb.)

## 📚 Referensi

- [Web Workers API - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API)
- [Vite Web Workers](https://vitejs.dev/guide/features.html#web-workers)
- *React untuk Teknik Industri* — Bab 06: Simulasi & Optimasi
