import HalamanInventori from './components/HalamanInventori';

export default function App() {
  return (
    <>
      <header className="app-header">
        <span style={{ fontSize: '1.6rem' }}>📦</span>
        <h1>Sistem Inventori Material</h1>
        <span className="subtitle">Bab 04 — React untuk Teknik Industri</span>
      </header>
      <HalamanInventori />
    </>
  );
}
