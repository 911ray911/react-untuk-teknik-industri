const { hapusMassal, updateMassal } = useInventori();

const handleHapusMassal = async () => {
  if (!confirm(`Hapus ${selectedIds.size} material?`))
    return;
  await hapusMassal([...selectedIds]);
  setSelectedIds(new Set());
};
