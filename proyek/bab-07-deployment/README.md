# Bab 07: Deployment — React untuk Teknik Industri

Proyek demo React yang dilengkapi konfigurasi deployment production-ready. Mencakup **Docker multi-stage build**, **Nginx**, **CI/CD dengan GitHub Actions**, dan **database backup automation**.

## 🎯 Tujuan Pembelajaran

Bab ini mengajarkan konsep deployment aplikasi React ke production:

1. **Containerization** — Mengemas aplikasi dalam Docker container
2. **Static File Serving** — Nginx sebagai web server untuk static assets
3. **CI/CD Pipeline** — Otomatisasi build dan deploy
4. **Backup Strategy** — Scheduled backup database dengan GitHub Actions
5. **Dependency Management** — Auto-update dengan Dependabot

## 🚀 Quick Start

```bash
# Development
npm install
npm run dev              # http://localhost:3000

# Build production
npm run build            # Output di /dist

# Docker
npm run docker:build     # Build Docker image
npm run docker:run       # Run di http://localhost:8080
```

## 📁 Struktur Proyek

```
bab-07-deployment/
├── index.html
├── package.json
├── vite.config.js
├── Dockerfile                        # Multi-stage Docker build
├── nginx.conf                        # Nginx configuration
├── README.md
├── .github/
│   ├── dependabot.yml                # Auto dependency updates
│   └── workflows/
│       ├── deploy.yml                # Deploy ke Vercel
│       └── backup.yml                # Backup Supabase
└── src/
    ├── main.jsx
    ├── App.jsx                       # Demo app (counter + deployment info)
    └── index.css
```

## 📦 File Deployment — Penjelasan

### 1. `Dockerfile` — Multi-stage Build

```
Stage 1 (build-stage):  Node.js 20 Alpine → npm ci → vite build
Stage 2 (production):   Nginx 1.27 Alpine   → serve /dist
```

**Keunggulan:**
- Image akhir hanya ~25MB (hanya Nginx + file statis)
- Tidak ada Node.js di production image
- Layer caching untuk `npm ci` mempercepat rebuild

### 2. `nginx.conf` — Konfigurasi Web Server

| Fitur | Deskripsi |
|-------|-----------|
| **Gzip** | Kompresi response untuk JS/CSS/JSON/SVG |
| **Cache** | Static assets di-cache 1 tahun (ada content hash) |
| **SPA Routing** | `try_files $uri /index.html` — semua path kembali ke React |
| **Security Headers** | X-Frame-Options, XSS-Protection, Referrer-Policy |

### 3. `.github/workflows/deploy.yml` — CI/CD Deploy

**Trigger:** Push ke `main`/`master`

**Flow:**
1. Checkout → Setup Node.js → `npm ci` → `npm run build`
2. Deploy ke Vercel via Vercel CLI dengan token dari GitHub Secrets

**Secret yang dibutuhkan di GitHub:**
- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

### 4. `.github/workflows/backup.yml` — Database Backup

**Trigger:** Setiap Senin 02:00 UTC + manual trigger

**Flow:**
1. Install PostgreSQL client
2. Jalankan `pg_dump` ke Supabase
3. Compress & upload sebagai GitHub Artifact (retensi 90 hari)
4. Notifikasi Slack jika gagal

**Secret yang dibutuhkan:**
- `SUPABASE_DB_URL`
- `SLACK_WEBHOOK_URL` (opsional, untuk alert)

### 5. `.github/dependabot.yml` — Dependency Auto-Update

Dependabot akan otomatis membuat PR untuk update:
- **npm packages** — setiap Senin, max 5 PR, React & Vite di-group
- **GitHub Actions** — setiap Senin
- **Docker base images** — setiap Senin

## 🏗️ Deployment Checklist

- [ ] Setup repository di GitHub
- [ ] Tambahkan secrets: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`
- [ ] Push ke branch `main` untuk trigger deploy otomatis
- [ ] Setup Supabase project dan tambahkan `SUPABASE_DB_URL` secret
- [ ] Konfigurasi Slack webhook untuk alert backup (opsional)
- [ ] Test Docker build: `docker build -t bab07 . && docker run -p 8080:80 bab07`
- [ ] Verifikasi aplikasi bisa diakses di Vercel URL

## 🔧 Troubleshooting

| Masalah | Solusi |
|---------|--------|
| Docker build lambat | Pastikan `.dockerignore` ada, layer caching bekerja |
| Nginx 404 di sub-path | Cek `try_files` di `nginx.conf` |
| Vercel deploy gagal | Verifikasi token & project ID di GitHub Secrets |
| Backup pg_dump error | Cek connection string format: `postgresql://user:pass@host:6543/db` |
| Dependabot tidak muncul | Tunggu hingga jadwal berikutnya, cek tab "Insights → Dependency graph" |

## 📚 Referensi

- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [Docker Multi-stage Builds](https://docs.docker.com/build/building/multi-stage/)
- [Nginx SPA Configuration](https://nginx.org/en/docs/http/ngx_http_core_module.html#try_files)
- [GitHub Actions — Vercel](https://github.com/amondnet/vercel-action)
- [Supabase pg_dump](https://supabase.com/docs/guides/platform/backups)
- *React untuk Teknik Industri* — Bab 07: Deployment
