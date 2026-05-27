import { useEffect, useState, useRef }
  from 'react';

function useNotifikasiStok() {
  const [notifikasi, setNotifikasi] = useState([]);
  const wsRef = useRef(null);

  useEffect(() => {
    const ws = new WebSocket(
      'ws://localhost:3001/notifikasi');
    wsRef.current = ws;

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setNotifikasi(prev => [data, ...prev]
        .slice(0, 20));
    };

    ws.onclose = () => {
      setTimeout(() => {
        wsRef.current = new WebSocket(
          'ws://localhost:3001/notifikasi');
      }, 3000);
    };

    return () => ws.close();
  }, []);

  const hapusNotif = (id) => {
    setNotifikasi(prev =>
      prev.filter(n => n.id !== id));
  };

  return { notifikasi, hapusNotif,
    jumlah: notifikasi.filter(
      n=>!n.dibaca).length };
}
