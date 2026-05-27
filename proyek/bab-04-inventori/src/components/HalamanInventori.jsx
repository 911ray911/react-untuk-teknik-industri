import { useState } from 'react';
import useInventori from '../hooks/useInventori';
import TabelInventori from './TabelInventori';
import FormMaterial from './FormMaterial';

export default function HalamanInventori() {
  const { materials, loading, error, createMaterial, updateMaterial, deleteMaterial, stats } =
    useInventori();

  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);

  const handleAdd = () => {
    setEditData(null);
    setModalOpen(true);
  };

  const handleEdit = (material) => {
    setEditData(material);
    setModalOpen(true);
  };

  const handleClose = () => {
    setModalOpen(false);
    setEditData(null);
  };

  const handleSubmit = async (formData) => {
    if (editData) {
      await updateMaterial(editData.id, formData);
    } else {
      await createMaterial(formData);
    }
  };

  if (error) {
    return (
      <div className="container">
        <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--danger)' }}>
          ❌ Gagal memuat data: {error}
          <br />
          <button className="btn btn-primary" style={{ marginTop: '1rem' }} onClick={() => window.location.reload()}>
            🔄 Coba Lagi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      {/* Stats */}
      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-label">Total Material</div>
          <div className="stat-value">{stats.totalMaterials}</div>
        </div>
        <div className="stat-card warning">
          <div className="stat-label">⚠️ Stok Rendah</div>
          <div className="stat-value">{stats.lowStockCount}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Unit Stok</div>
          <div className="stat-value">{stats.totalStock.toLocaleString('id-ID')}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Kondisi Gudang</div>
          <div className="stat-value" style={{ fontSize: '0.95rem', fontWeight: 700, marginTop: '0.5rem' }}>
            {stats.lowStockCount > 3 ? '🔴 Perlu Restock' : stats.lowStockCount > 0 ? '🟡 Perhatian' : '🟢 Aman'}
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
        <button className="btn btn-success" onClick={handleAdd}>
          ➕ Tambah Material
        </button>
      </div>

      {/* Table */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--gray-400)' }}>
          ⏳ Memuat data inventori...
        </div>
      ) : (
        <TabelInventori data={materials} onEdit={handleEdit} onDelete={deleteMaterial} />
      )}

      {/* Modal Form */}
      <FormMaterial
        isOpen={modalOpen}
        onClose={handleClose}
        onSubmit={handleSubmit}
        initialData={editData}
      />
    </div>
  );
}
