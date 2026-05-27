import ReactFlow, { Controls, Background,
  MiniMap } from 'reactflow';
import 'reactflow/dist/style.css';

const nodes = [
  {id:'1',type:'input',
   data:{label:'Supplier'},
   position:{x:0,y:100}},
  {id:'2',data:{label:
     'CNC Machining\nCT:12m\nUT:87%'},
   position:{x:200,y:100}},
  {id:'3',data:{label:
     'Assembly\nCT:8m\nUT:73%'},
   position:{x:400,y:100}},
  {id:'4',data:{label:
     'Inspection\nCT:5m\nUT:95%'},
   position:{x:600,y:100}},
  {id:'5',type:'output',
   data:{label:'Customer'},
   position:{x:800,y:100}}];

const edges = [
  {id:'e1-2',source:'1',target:'2',
   label:'2 hari',animated:true},
  {id:'e2-3',source:'2',target:'3',
   label:'0.5 hari'},
  {id:'e3-4',source:'3',target:'4',
   label:'0.2 hari'},
  {id:'e4-5',source:'4',target:'5',
   label:'1 hari'}];

function PetaValueStream() {
  return (<div style={{width:'100%',height:500}}>
    <ReactFlow nodes={nodes} edges={edges}
      fitView>
      <Controls/><Background/><MiniMap/>
    </ReactFlow></div>);}
