import { useState } from 'react';
import { DndContext, closestCorners, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import KolomKanban from './KolomKanban';

const DATA = {
  backlog:{id:'backlog',judul:'Backlog',kartu:[{id:'k1',judul:'Setup mesin CNC-03',prioritas:'tinggi'},{id:'k2',judul:'Kalibrasi sensor suhu Line-2',prioritas:'sedang'},{id:'k7',judul:'Inspeksi conveyor belt C-2',prioritas:'rendah'}]},
  todo:{id:'todo',judul:'To Do',kartu:[{id:'k3',judul:'Ganti oli Injection-03',prioritas:'tinggi'},{id:'k8',judul:'Update firmware PLC',prioritas:'sedang'}]},
  inProgress:{id:'inProgress',judul:'In Progress',kartu:[{id:'k4',judul:'Perbaiki motor conveyor',prioritas:'tinggi'},{id:'k9',judul:'Cleaning tangki coolant',prioritas:'rendah'}]},
  review:{id:'review',judul:'Review',kartu:[{id:'k5',judul:'Audit safety pengelasan',prioritas:'sedang'}]},
  done:{id:'done',judul:'Done',kartu:[{id:'k6',judul:'Training operator CNC-01',prioritas:'sedang'},{id:'k10',judul:'Pasang sensor IoT Packaging',prioritas:'tinggi'}]}
};

export default function PapanKanban() {
  const [kolom, setKolom] = useState(DATA);
  const sensors = useSensors(useSensor(PointerSensor,{activationConstraint:{distance:5}}));
  function handleDragEnd({active,over}) {
    if(!over)return;let kartu=null;const baru={};
    for(const[k,v]of Object.entries(kolom)){const d=v.kartu.find(c=>c.id===active.id);if(d){kartu=d;baru[k]={...v,kartu:v.kartu.filter(c=>c.id!==active.id)}}else baru[k]={...v}}
    if(!kartu||!baru[over.id])return;baru[over.id]={...baru[over.id],kartu:[...baru[over.id].kartu,kartu]};setKolom(baru);
  }
  return(<div className="papan-kanban"><h2>Kanban Board - Sel Produksi A</h2><DndContext sensors={sensors} collisionDetection={closestCorners} onDragEnd={handleDragEnd}><div className="kolom-kolom">{Object.values(kolom).map(k=><KolomKanban key={k.id} kolom={k}/>)}</div></DndContext></div>);
}