function ToolbarMassal({ selectedIds, onHapusMassal,
                         onUpdateMassal }) {
  const jumlah = selectedIds.size;
  if (jumlah === 0) return null;

  return (
    <div className="toolbar-massal">
      <span>{jumlah} material dipilih</span>
      <button onClick={onHapusMassal}
        className="btn-hapus-massal">
        Hapus {jumlah} Material</button>
      <button onClick={()=>onUpdateMassal(
        selectedIds,'kategori','Kemasan')}>
        Set Kategori ke Kemasan</button>
    </div>);
}
