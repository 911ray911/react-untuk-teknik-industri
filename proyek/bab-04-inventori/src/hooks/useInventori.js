import { useState, useEffect, useCallback } from 'react';

const API_BASE = '/api/material';

export default function useInventori() {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all materials
  const fetchMaterials = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch(API_BASE);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setMaterials(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Create material
  const createMaterial = async (material) => {
    const res = await fetch(API_BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(material),
    });
    if (!res.ok) throw new Error('Gagal menambah material');
    const newMat = await res.json();
    setMaterials((prev) => [...prev, newMat]);
    return newMat;
  };

  // Update material
  const updateMaterial = async (id, material) => {
    const res = await fetch(`${API_BASE}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(material),
    });
    if (!res.ok) throw new Error('Gagal memperbarui material');
    const updated = await res.json();
    setMaterials((prev) => prev.map((m) => (m.id === id ? updated : m)));
    return updated;
  };

  // Delete material
  const deleteMaterial = async (id) => {
    const res = await fetch(`${API_BASE}/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Gagal menghapus material');
    setMaterials((prev) => prev.filter((m) => m.id !== id));
  };

  useEffect(() => {
    fetchMaterials();
  }, [fetchMaterials]);

  // Derived stats
  const totalMaterials = materials.length;
  const lowStockCount = materials.filter((m) => m.stock <= m.minStock).length;
  const totalStock = materials.reduce((sum, m) => sum + m.stock, 0);

  return {
    materials,
    loading,
    error,
    fetchMaterials,
    createMaterial,
    updateMaterial,
    deleteMaterial,
    stats: { totalMaterials, lowStockCount, totalStock },
  };
}
