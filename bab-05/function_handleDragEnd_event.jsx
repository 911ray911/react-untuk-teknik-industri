function handleDragEnd(event) {
  const { active, over } = event;
  if (!over) return;

  const targetKolom = kolom[over.id];
  if (over.id === 'inProgress' &&
      targetKolom.kartu.length >= 3) {
    alert('WIP limit In Progress tercapai (max 3).'
      + ' Selesaikan kartu yang ada dulu.');
    return;
  }

  if (over.id === 'review' &&
      targetKolom.kartu.length >= 3) {
    alert('WIP limit Review tercapai (max 3).');
    return;
  }

  // ... lanjutkan logika pindah kartu
}
