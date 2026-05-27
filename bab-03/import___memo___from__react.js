import { memo } from 'react';

const KartuKPI = memo(function KartuKPI({
  label, nilai, target, satuan, status
}) {
  // ... render
  // KartuKPI hanya merender ulang jika
  // salah satu props berubah
});
