/**
 * Threshold untuk evaluasi performa KPI.
 * Semua nilai dalam persen kecuali disebutkan lain.
 */

export const THRESHOLDS = {
  OEE: {
    good: 85,
    warning: 70,
    // < 70  → buruk
    // 70–85 → peringatan
    // ≥ 85  → baik
  },
  throughput: {
    good: 120,  // unit/jam — target minimum
    warning: 80,
  },
  defectRate: {
    good: 3,    // ≤ 3% → baik
    warning: 5, // 3–5% → peringatan
    // > 5%   → buruk
  },
};

/**
 * Evaluasi nilai terhadap threshold dan kembalikan status warna.
 * @param {'OEE'|'throughput'|'defectRate'} type - Jenis KPI
 * @param {number} value - Nilai yang dievaluasi
 * @returns {'good'|'warning'|'bad'}
 */
export function evaluateThreshold(type, value) {
  const t = THRESHOLDS[type];
  if (!t) return 'good';

  if (type === 'defectRate') {
    if (value <= t.good) return 'good';
    if (value <= t.warning) return 'warning';
    return 'bad';
  }

  // Untuk OEE dan throughput: semakin tinggi semakin baik
  if (value >= t.good) return 'good';
  if (value >= t.warning) return 'warning';
  return 'bad';
}

/**
 * Ambil warna CSS berdasarkan status threshold.
 */
export function thresholdColor(status) {
  switch (status) {
    case 'good':
      return '#16a34a';
    case 'warning':
      return '#ca8a04';
    case 'bad':
      return '#dc2626';
    default:
      return '#6b7280';
  }
}
