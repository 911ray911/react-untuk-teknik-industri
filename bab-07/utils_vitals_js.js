// utils/vitals.js
import { onCLS, onFID, onLCP,
  onTTFB } from 'web-vitals';

export function initVitals() {
  onCLS(metric => {
    logger.info('Web Vital: CLS', {
      value: metric.value,
      rating: metric.rating
    });
  });

  onLCP(metric => {
    logger.info('Web Vital: LCP', {
      value: metric.value,
      rating: metric.rating
    });
    if (metric.rating === 'poor') {
      logger.warn('LCP buruk, perlu optimasi',
        {value: metric.value});
    }
  });

  onFID(metric => {
    logger.info('Web Vital: FID', {
      value: metric.value,
      rating: metric.rating
    });
  });

  onTTFB(metric => {
    logger.info('Web Vital: TTFB', {
      value: metric.value,
      rating: metric.rating
    });
  });
}
