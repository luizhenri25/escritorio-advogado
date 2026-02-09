import React from 'react';
import { LayoutDashboard, Users, ClipboardList, Gavel, Calendar as CalendarIcon, DollarSign, BarChart3, FileText } from 'lucide-react';

function SidebarBtn({ icon: Icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '14px 16px',
        borderRadius: '12px',
        border: 'none',
        background: active ? '#00A88F' : 'transparent',
        color: active ? 'white' : '#CBD5E1',
        fontWeight: '600',
        cursor: 'pointer',
        transition: '0.2s',
        width: '100%',
        textAlign: 'left',
        fontSize: '14px'
      }}
    >
      {Icon && <Icon size={18} />}
      {label}
    </button>
  );
}

export function Sidebar({ onLogout, activeTab, setActiveTab }) {
  return (
    <aside className="sidebar">
      <div style={{padding:'30px', background:'#003563', display:'flex', alignItems:'center', gap:'12px'}}>
        <div style={{width:'40px', height:'40px', background:'#00A88F', borderRadius:'8px', display:'flex', alignItems:'center', justifyContent:'center', color:'white', fontWeight:'900', textAlign:'center', lineHeight:'40px'}}>N</div>
        <span style={{color:'white', fontWeight:'800', fontSize:'18px'}}>NPS ADVOCACIA</span>
      </div>
      <nav style={{flexGrow:1, padding:'20px', display:'flex', flexDirection:'column', gap:'8px'}}>
        <SidebarBtn icon={LayoutDashboard} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
        <SidebarBtn icon={Users} label="Clientes" active={activeTab === 'clientes'} onClick={() => setActiveTab('clientes')} />
        <SidebarBtn icon={BarChart3} label="Produtividade" active={activeTab === 'produtividade'} onClick={() => setActiveTab('produtividade')} />
        <SidebarBtn icon={ClipboardList} label="Administrativo" active={activeTab === 'administrativo'} onClick={() => setActiveTab('administrativo')} />
        <SidebarBtn icon={Gavel} label="Judicial" active={activeTab === 'judicial'} onClick={() => setActiveTab('judicial')} />
        <SidebarBtn icon={CalendarIcon} label="Agenda Prazos" active={activeTab === 'agenda'} onClick={() => setActiveTab('agenda')} />
        <SidebarBtn icon={DollarSign} label="Financeiro" active={activeTab === 'financeiro'} onClick={() => setActiveTab('financeiro')} />
        <SidebarBtn icon={FileText} label="Recibos" active={activeTab === 'recibos'} onClick={() => setActiveTab('recibos')} />
      </nav>
      <button onClick={onLogout} style={{margin:'20px', padding:'12px', borderRadius:'12px', background:'rgba(239, 68, 68, 0.1)', color:'#F87171', border:'none', cursor:'pointer', fontWeight:'800'}}>SAIR</button>
    </aside>
  );
}