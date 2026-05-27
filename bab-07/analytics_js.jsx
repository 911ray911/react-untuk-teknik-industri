// analytics.js
import ReactGA from 'react-ga4';

export function initAnalytics() {
  if (import.meta.env.PROD) {
    ReactGA.initialize(
      import.meta.env.VITE_GA_MEASUREMENT_ID);
  }
}

export function trackPageView(path) {
  ReactGA.send({
    hitType: 'pageview',
    page: path
  });
}

export function trackEvent(category,
  action, label, value) {
  ReactGA.event({
    category, action, label, value
  });
}

// Di komponen: track event saat
// pengguna menjalankan optimasi
function RunOptimizationButton() {
  const handleRun = () => {
    trackEvent('optimasi', 'run',
      'penjadwalan_job_shop');
    runOptimization();
  };
  return <button onClick={handleRun}>
    Jalankan Optimasi</button>;}
