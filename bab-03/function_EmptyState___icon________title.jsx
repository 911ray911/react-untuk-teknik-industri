function EmptyState({ icon = '📊', title, description, action }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      {action && (
        <button onClick={action.onClick}
                className="btn-primary">
          {action.label}
        </button>
      )}
    </div>
  );
}

// Contoh penggunaan di tabel defect:
function TabelDefect({ data }) {
  if (!data || data.length === 0) {
    return (
      <EmptyState
        icon="✅"
        title="Tidak Ada Defect Tercatat"
        description="Semua mesin memproduksi unit
          tanpa cacat pada periode ini."
        action={{
          label: 'Lihat Riwayat Sebelumnya',
          onClick: () => setPeriode('minggu-lalu'),
        }}
      />
    );
  }
  // ... render tabel normal
}
