import { useState, useEffect } from 'react';

const MESIN = [
  {id:1,nama:'CNC Milling-01',area:'Sel-A'},
  {id:2,nama:'CNC Turning-02',area:'Sel-A'},
  {id:3,nama:'Injection-03',area:'Sel-B'},
  {id:4,nama:'Laser Cut-04',area:'Sel-B'},
  {id:5,nama:'Assembly-05',area:'Sel-C'},
  {id:6,nama:'Packaging-06',area:'Sel-C'}];

function SistemAndon() {
  const [statusMesin, setStatusMesin] = useState(
    MESIN.reduce((acc,m)=>({...acc,
      [m.id]:{status:'hijau',
              sejak:Date.now()}}),{}));
  const [log, setLog] = useState([]);

  function ubahStatus(id, statusBaru) {
    setStatusMesin(prev=>({...prev,
      [id]:{status:statusBaru,
            sejak:Date.now()}}));
    const mesin = MESIN.find(m=>m.id===id);
    setLog(prev=>[{id:Date.now(),
      mesin:mesin.nama, status:statusBaru,
      waktu:new Date().toLocaleTimeString(
        'id-ID',{hour:'2-digit',
                 minute:'2-digit'})},
      ...prev].slice(0,50));
  }

  useEffect(() => {
    const interval = setInterval(() => {
      const sekarang = Date.now();
      Object.entries(statusMesin)
        .forEach(([id, s]) => {
        if (s.status === 'merah' &&
            sekarang - s.sejak > 300000) {
          console.log(`ESKALASI: Mesin ${id}
            merah >5 menit`);}});
    }, 10000);
    return () => clearInterval(interval);
  }, [statusMesin]);

  const darurat = Object.values(statusMesin)
    .some(s => s.status === 'merah');

  return (
    <div className={`sistem-andon ${
      darurat ? 'andon-darurat' : ''}`}>
      <div className="andon-header">
        <h2>Sistem Andon</h2>
        {darurat && <div className="alert-darurat">
          STATUS DARURAT</div>}
      </div>
      <div className="grid-andon">
        {MESIN.map(mesin => {
          const s = statusMesin[mesin.id];
          return (
            <div key={mesin.id}
              className={`kartu-andon ${s.status}`}>
              <div className="andon-info">
                <strong>{mesin.nama}</strong>
                <span>{mesin.area}</span></div>
              <div className="andon-status">
                <span className={`lampu ${s.status}`}/>
                <span>{s.status==='hijau'?'Normal'
                  :s.status==='kuning'?'Perhatian'
                  :'BERHENTI'}</span></div>
              <div className="andon-tombol">
                <button onClick={()=>
                  ubahStatus(mesin.id,'hijau')}
                  className="btn-hijau">Normal</button>
                <button onClick={()=>
                  ubahStatus(mesin.id,'kuning')}
                  className="btn-kuning">Perhatian</button>
                <button onClick={()=>
                  ubahStatus(mesin.id,'merah')}
                  className="btn-merah">Berhenti</button>
              </div></div>);})}
      </div>
      <div className="andon-log">
        <h3>Log Kejadian</h3>
        {log.map(entry=>(
          <div key={entry.id}
            className={`log-entry ${entry.status}`}>
            <span>{entry.waktu}</span>
            <span>{entry.mesin}</span>
            <span>{entry.status==='merah'
              ?'BERHENTI':entry.status==='kuning'
              ?'Perhatian':'Normal'}</span>
          </div>))}
      </div></div>);}
