import { useState, useEffect, useCallback }
  from 'react';
const API = '/api/material';

function useInventori() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async (params='')=>{
    setLoading(true);
    try {
      const res=await fetch(`${API}${params}`);
      if(!res.ok) throw new Error(`HTTP ${res.status}`);
      setData(await res.json()); setError(null);
    } catch(err) { setError(err.message); }
    finally { setLoading(false); }
  },[]);

  const tambahMaterial = async (m) => {
    const res=await fetch(API,{method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify(m)});
    if(!res.ok) throw new Error('Gagal menambah');
    await fetchData(); return res.json();
  };

  const perbaruiMaterial = async (id, m) => {
    const res=await fetch(`${API}/${id}`,
      {method:'PUT',
       headers:{'Content-Type':'application/json'},
       body:JSON.stringify(m)});
    if(!res.ok) throw new Error('Gagal update');
    await fetchData(); return res.json();
  };

  const hapusMaterial = async (id) => {
    const res=await fetch(`${API}/${id}`,
      {method:'DELETE'});
    if(!res.ok) throw new Error('Gagal hapus');
    await fetchData();
  };

  useEffect(()=>{fetchData();},[fetchData]);
  return {data,loading,error,tambahMaterial,
    perbaruiMaterial,hapusMaterial,fetchData};
}
