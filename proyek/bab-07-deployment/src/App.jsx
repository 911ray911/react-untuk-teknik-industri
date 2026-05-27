import { useState, useEffect } from 'react';

export default function App() {
  const [count, setCount] = useState(0);
  const [deployInfo, setDeployInfo] = useState({});

  useEffect(() => {
    setDeployInfo({
      timestamp: new Date().toLocaleString('id-ID'),
      env: import.meta.env.MODE,
      viteVersion: '5.x',
      reactVersion: '18.x',
    });
  }, []);

  return (
    <div className="app">
      <header className="hero">
        <div className="hero-icon">🚀</div>
        <h1>React Deployment Demo</h1>
        <p className="hero-subtitle">
          Bab 07: Deployment &mdash; Docker + Nginx + CI/CD (GitHub Actions)
        </p>
      </header>

      <main className="content">
        {/* Counter Demo */}
        <section className="card counter-card">
          <h2>🧪 Demo Interaktif</h2>
          <p className="card-desc">
            Counter ini membuktikan bahwa aplikasi React berjalan dengan baik
            di environment production.
          </p>
          <div className="counter-display">
            <span className="counter-value">{count}</span>
          </div>
          <div className="counter-buttons">
            <button className="btn btn-primary" onClick={() => setCount((c) => c + 1)}>
              + Increment
            </button>
            <button className="btn btn-outline" onClick={() => setCount(0)}>
              Reset
            </button>
            <button className="btn btn-danger" onClick={() => setCount((c) => Math.max(0, c - 1))}>
              - Decrement
            </button>
          </div>
        </section>

        {/* Deployment Info */}
        <section className="card info-card">
          <h2>📦 Informasi Deployment</h2>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">Build Timestamp</span>
              <span className="info-value">{deployInfo.timestamp || '—'}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Environment</span>
              <span className="info-value badge badge-green">{deployInfo.env || '—'}</span>
            </div>
            <div className="info-item">
              <span className="info-label">React</span>
              <span className="info-value">{deployInfo.reactVersion || '—'}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Vite</span>
              <span className="info-value">{deployInfo.viteVersion || '—'}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Serving</span>
              <span className="info-value">Nginx (Docker)</span>
            </div>
            <div className="info-item">
              <span className="info-label">CI/CD</span>
              <span className="info-value">GitHub Actions</span>
            </div>
          </div>
        </section>

        {/* Deployment Files */}
        <section className="card files-card">
          <h2>📁 File Deployment</h2>
          <p className="card-desc">
            Proyek ini dilengkapi file deployment production-ready:
          </p>
          <ul className="file-list">
            <li>
              <code>Dockerfile</code> — Multi-stage build (Node.js build → Nginx serve)
            </li>
            <li>
              <code>nginx.conf</code> — Konfigurasi Nginx dengan gzip, cache, dan SPA routing
            </li>
            <li>
              <code>.github/workflows/deploy.yml</code> — Auto-deploy ke Vercel via GitHub Actions
            </li>
            <li>
              <code>.github/workflows/backup.yml</code> — Backup database Supabase terjadwal
            </li>
            <li>
              <code>.github/dependabot.yml</code> — Auto-update dependencies
            </li>
          </ul>
        </section>

        {/* Quick Start */}
        <section className="card quickstart-card">
          <h2>⚡ Quick Start</h2>
          <pre className="code-block">{`# Development
npm install && npm run dev

# Production build
npm run build

# Docker build & run
npm run docker:build
npm run docker:run
# App tersedia di http://localhost:8080`}</pre>
        </section>
      </main>

      <footer className="footer">
        <p>
          React untuk Teknik Industri — Bab 07: Deployment &copy; {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}
