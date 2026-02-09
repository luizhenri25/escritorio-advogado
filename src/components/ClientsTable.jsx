import React from 'react';
import { Pencil, Trash2, Star, Printer, X } from 'lucide-react';

export function ClientsTable({ records, selectedClient, setSelectedClient, startEdit, handleDelete }) {
  return (
    <>
      <div className="card" style={{padding:0, overflow:'hidden'}}>
        <table>
          <thead style={{background:'#F9FAFB', borderBottom:'1px solid #F1F5F9'}}>
            <tr><th style={{padding:'20px'}}>Cliente</th><th style={{padding:'20px'}}>Área / Fase</th><th style={{padding:'20px'}}>Situação</th><th style={{padding:'20px', textAlign:'center'}}>Gestão</th></tr>
          </thead>
          <tbody>
            {records.map(r => (
              <tr key={r.id} onClick={() => setSelectedClient(r)} style={{background: selectedClient?.id === r.id ? '#F0F9FF' : 'transparent', borderBottom:'1px solid #F1F5F9'}}>
                <td data-label="Cliente"><div style={{display:'flex', alignItems:'center', gap:'10px'}}>{r.is_primeira_consulta && <Star size={18} fill="#00A88F" color="#00A88F"/>} <div><strong>{r.nome}</strong><br/><small style={{color:'#94A3B8'}}>{r.cpf}</small></div></div></td>
                <td data-label="Área"><span className="badge" style={{background:'#F1F5F9', color:'#64748B'}}>{r.area_direito}</span><br/><small style={{fontWeight:800, color: r.tipo_processo === 'Administrativo' ? '#00A88F' : '#004077'}}>{r.fase_caso}</small></td>
                <td data-label="Status"><span className={`badge badge-${(r.status||"aberto").toLowerCase().replace(" ","").replace("andamento","em")}`}>{r.status}</span></td>
                <td data-label="Ações"><div style={{display:'flex', justifyContent:'center', gap:'10px'}}><button onClick={(e) => { e.stopPropagation(); startEdit(r); }} className="action-btn"><Pencil size={14}/></button><button onClick={(e) => { e.stopPropagation(); handleDelete(r.id); }} className="action-btn" style={{color:'#FF4500'}}><Trash2 size={14}/></button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selectedClient && (
        <div style={{background:'#004077', padding:'40px', borderRadius:'40px', color:'white', position:'relative', overflow:'hidden'}} className="animate-in slide-in-from-bottom">
          <div style={{display:'flex', justifyContent:'space-between', marginBottom:'30px'}}>
            <div><h4 className="label-nps" style={{color:'#00A88F'}}>Ficha Técnica Premium | {selectedClient.area_direito}</h4><h2 style={{fontSize:'28px', fontWeight:'800'}}>{selectedClient.nome}</h2></div>
            <div style={{display:'flex', gap:10}}>
              <button onClick={() => window.print()} style={{background:'rgba(255,255,255,0.1)', border:'none', padding:'12px', borderRadius:'15px', color:'white', cursor:'pointer'}}><Printer size={22}/></button>
              <button onClick={() => setSelectedClient(null)} style={{background:'rgba(255,255,255,0.1)', border:'none', padding:'12px', borderRadius:'15px', color:'white', cursor:'pointer'}}><X size={22}/></button>
            </div>
          </div>
          <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(180px, 1fr))', gap:'25px', borderBottom:'1px solid rgba(255,255,255,0.1)', paddingBottom:'30px', marginBottom:'30px'}}>
            <div><label className="label-nps" style={{color:'rgba(255,255,255,0.7)'}}>CPF</label><p style={{fontSize:'16px', fontWeight:'600'}}>{selectedClient.cpf}</p></div>
            <div><label className="label-nps" style={{color:'rgba(255,255,255,0.7)'}}>Contato</label><p style={{fontSize:'16px', fontWeight:'600'}}>{selectedClient.contato}</p></div>
            <div><label className="label-nps" style={{color:'rgba(255,255,255,0.7)'}}>Data Nascimento</label><p style={{fontSize:'16px', fontWeight:'600'}}>{selectedClient.data_nascimento ? new Date(selectedClient.data_nascimento).toLocaleDateString('pt-BR') : '-'}</p></div>
            <div><label className="label-nps" style={{color:'rgba(255,255,255,0.7)'}}>Endereço</label><p style={{fontSize:'16px', fontWeight:'600'}}>{selectedClient.endereco || '-'}</p></div>
          </div>
          <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(180px, 1fr))', gap:'25px', borderBottom:'1px solid rgba(255,255,255,0.1)', paddingBottom:'30px', marginBottom:'30px'}}>
            <div><label className="label-nps" style={{color:'rgba(255,255,255,0.7)'}}>Tipo Processo</label><p style={{fontSize:'16px', fontWeight:'600'}}>{selectedClient.tipo_processo}</p></div>
            <div><label className="label-nps" style={{color:'rgba(255,255,255,0.7)'}}>Área Direito</label><p style={{fontSize:'16px', fontWeight:'600'}}>{selectedClient.area_direito}</p></div>
            <div><label className="label-nps" style={{color:'rgba(255,255,255,0.7)'}}>Fase Caso</label><p style={{fontSize:'16px', fontWeight:'600'}}>{selectedClient.fase_caso}</p></div>
            <div><label className="label-nps" style={{color:'rgba(255,255,255,0.7)'}}>Status</label><p style={{fontSize:'16px', fontWeight:'600'}}>{selectedClient.status}</p></div>
          </div>
          <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(180px, 1fr))', gap:'25px'}}>
            <div><label className="label-nps" style={{color:'rgba(255,255,255,0.7)'}}>Processo Número</label><p style={{fontSize:'16px', fontWeight:'600'}}>{selectedClient.processo_num || '-'}</p></div>
            <div><label className="label-nps" style={{color:'rgba(255,255,255,0.7)'}}>Vara / Fórum</label><p style={{fontSize:'16px', fontWeight:'600'}}>{selectedClient.vara_forum || '-'}</p></div>
            <div><label className="label-nps" style={{color:'rgba(255,255,255,0.7)'}}>Data Protocolo</label><p style={{fontSize:'16px', fontWeight:'600'}}>{selectedClient.data_protocolo ? new Date(selectedClient.data_protocolo).toLocaleDateString('pt-BR') : '-'}</p></div>
            <div><label className="label-nps" style={{color:'rgba(255,255,255,0.7)'}}>Orgão Responsável</label><p style={{fontSize:'16px', fontWeight:'600'}}>{selectedClient.orgao_responsavel || '-'}</p></div>
          </div>
        </div>
      )}
    </>
  );
}