import React from 'react';
import { Plus, Search, X } from 'lucide-react';

export function Header({ activeTab, setActiveTab, setIsEditing, setFormData, initialForm, setShowModal, searchTerm, setSearchTerm }) {
  return (
    <header style={{marginBottom:'35px', display:'flex', flexDirection:'column', gap:'20px'}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h1 style={{color:'#004077', fontWeight:'800', fontSize:'28px'}}>{activeTab.toUpperCase()}</h1>
        <div style={{display:'flex', gap:10}}>
          {activeTab !== 'financeiro' && <button onClick={() => { setIsEditing(false); setFormData(initialForm); setShowModal(true); }} className="btn-nps"><Plus size={18}/> ADICIONAR CLIENTE</button>}
          {activeTab === 'financeiro' && <button onClick={() => { setIsEditing(false); setFormData({...initialForm, categoria_origem: 'Geral', data_registro: new Date().toISOString().slice(0,16)}); setShowModal(true); }} className="btn-nps" style={{background:'#004077'}}><Plus size={18}/> LANÇAMENTO AVULSO</button>}
        </div>
      </div>
      <div className="search-bar">
        <Search size={18} color="#94A3B8" />
        <input className="search-input" type="text" placeholder="Buscar Nome, CPF, Processo ou Área..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        {searchTerm && <X size={16} color="#94A3B8" style={{cursor:'pointer'}} onClick={() => setSearchTerm('')} />}
      </div>
    </header>
  );
}