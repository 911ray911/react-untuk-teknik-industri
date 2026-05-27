// main.jsx
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  integrations: [
    Sentry.browserTracingIntegration(),
    Sentry.replayIntegration(),
  ],
  tracesSampleRate: 0.1,
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
  environment: import.meta.env.MODE,
});

// Bungkus root dengan ErrorBoundary
function FallbackComponent({ error }) {
  return (
    <div className="p-8 text-center">
      <h1 className="text-2xl font-bold
        text-red-600">Terjadi Kesalahan</h1>
      <p className="mt-2 text-gray-600">
        Tim teknis sudah mendapat notifikasi.
        Silakan muat ulang halaman.</p>
      <button onClick={()=>window.location.reload()}
        className="mt-4 px-6 py-2 bg-blue-600
        text-white rounded">
        Muat Ulang</button>
    </div>);}

const container = document.getElementById('root');
const root = createRoot(container);
root.render(
  <Sentry.ErrorBoundary
    fallback={FallbackComponent}>
    <App />
  </Sentry.ErrorBoundary>);
