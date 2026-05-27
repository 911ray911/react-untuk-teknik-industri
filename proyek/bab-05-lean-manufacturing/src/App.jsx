import { useState } from 'react';
import PapanKanban from './components/PapanKanban';
import SistemAndon from './components/SistemAndon';
import './App.css';

function App() {
  const [tab, setTab] = useState('kanban');
  return (
    <div className="app">
      <header className="app-header">
        <h1>Lean Manufacturing Tools</h1>
        <nav>
          <button className={tab==='kanban'?'active':''} onClick={()=>setTab('kanban')}>Kanban Board</button>
          <button className={tab==='andon'?'active':''} onClick={()=>setTab('andon')}>Sistem Andon</button>
        </nav>
      </header>
      <main>{tab==='kanban'?<PapanKanban/>:<SistemAndon/>}</main>
    </div>);
}
export default App;
