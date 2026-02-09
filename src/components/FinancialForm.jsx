import React from 'react';
import { X } from 'lucide-react';

export function FinancialForm({ formData, setFormData, onSave, onClose, isEditing }) {
  return (
    <div style={{position:'fixed', top:0, left:0, width:'100vw', height:'100vh', background:'rgba(0,0,0,0.5)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000}}>
      <div className="card" style={{width:'95%', maxWidth:'800px', maxHeight:'90vh', overflowY:'auto'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'0px', background:'#004077', padding:'25px', color:'white', borderRadius:'24px 24px 0 0'}}>
          <h2 style={{fontSize:'18px', fontWeight:'800'}}>{isEditing ? 'Editar Lançamento' : 'Novo Lançamento'}</h2>
          <button onClick={onClose} style={{color:'white', background:'none', border:'none', cursor:'pointer'}}><X size={26}/></button>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); onSave(e); }} style={{padding:'25px'}}>

          {/* SEÇÃO: TIPO DE LANÇAMENTO */}
          <div style={{marginBottom:'25px'}}>
            <h3 style={{fontSize:'14px', fontWeight:'900', color:'#004077', marginBottom:'15px', textTransform:'uppercase'}}>📊 Tipo de Lançamento</h3>
            <div style={{display:'flex', gap:'10px', background:'#F1F5F9', padding:'6px', borderRadius:'12px'}}>
              <button 
                type="button" 
                onClick={() => setFormData({...formData, categoria_origem: 'Cliente'})} 
                style={{flex:1, padding:'12px', borderRadius:'10px', border:'none', background: formData.categoria_origem === 'Cliente' ? 'white' : 'transparent', fontWeight:'800', color: formData.categoria_origem === 'Cliente' ? '#004077' : '#94A3B8', cursor:'pointer'}}
              >
                CLIENTE / ENTRADA
              </button>
              <button 
                type="button" 
                onClick={() => setFormData({...formData, categoria_origem: 'Geral'})} 
                style={{flex:1, padding:'12px', borderRadius:'10px', border:'none', background: formData.categoria_origem === 'Geral' ? 'white' : 'transparent', fontWeight:'800', color: formData.categoria_origem === 'Geral' ? '#EF4444' : '#94A3B8', cursor:'pointer'}}
              >
                DESPESA / SAÍDA
              </button>
            </div>
          </div>

          {/* SEÇÃO: DADOS DO LANÇAMENTO */}
          <div style={{marginBottom:'25px'}}>
            <h3 style={{fontSize:'14px', fontWeight:'900', color:'#004077', marginBottom:'15px', textTransform:'uppercase'}}>💰 Dados Financeiros</h3>
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'15px'}}>
              <div><label className="label-nps">DESCRIÇÃO / NOME *</label>
                <input required className="input-nps" placeholder={formData.categoria_origem === 'Cliente' ? 'Nome do cliente' : 'Descrição da despesa'} value={formData.nome} onChange={e => setFormData({...formData, nome: e.target.value})} />
              </div>
              <div><label className="label-nps">VALOR (R$) *</label>
                <input required type="number" step="0.01" className="input-nps" placeholder="0.00" value={formData.honorarios_valor || formData.saida_valor || ''} onChange={e => {
                  if(formData.categoria_origem === 'Cliente') {
                    setFormData({...formData, honorarios_valor: e.target.value});
                  } else {
                    setFormData({...formData, saida_valor: e.target.value});
                  }
                }} />
              </div>
            </div>
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'15px', marginTop:'15px'}}>
              <div><label className="label-nps">DATA DO LANÇAMENTO</label>
                <input type="date" className="input-nps" value={formData.data_registro} onChange={e => setFormData({...formData, data_registro: e.target.value})} />
              </div>
              <div><label className="label-nps">MÉTODO PAGAMENTO</label>
                <select className="input-nps" value={formData.honorarios_metodo} onChange={e => setFormData({...formData, honorarios_metodo: e.target.value})}>
                  <option value="Pix">Pix</option>
                  <option value="Dinheiro">Dinheiro</option>
                  <option value="Cartão">Cartão</option>
                  <option value="Transferência">Transferência Bancária</option>
                  <option value="Cheque">Cheque</option>
                </select>
              </div>
            </div>
          </div>

          {/* SEÇÃO: DETALHES ADICIONAIS */}
          {formData.categoria_origem === 'Cliente' && (
            <div style={{marginBottom:'25px', background:'#F0FDFA', padding:'20px', borderRadius:'15px', border:'1px solid #A7F3D0'}}>
              <h3 style={{fontSize:'14px', fontWeight:'900', color:'#00A88F', marginBottom:'15px', textTransform:'uppercase'}}>📋 Dados do Cliente</h3>
              <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'15px'}}>
                <div><label className="label-nps">CPF / CNPJ</label>
                  <input className="input-nps" value={formData.cpf} onChange={e => setFormData({...formData, cpf: e.target.value})} />
                </div>
                <div><label className="label-nps">TELEFONE</label>
                  <input className="input-nps" value={formData.contato} onChange={e => setFormData({...formData, contato: e.target.value})} />
                </div>
              </div>
              <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'15px', marginTop:'15px'}}>
                <div><label className="label-nps">PARCELAS</label>
                  <input type="number" min="1" className="input-nps" value={formData.honorarios_parcelas} onChange={e => setFormData({...formData, honorarios_parcelas: e.target.value})} />
                </div>
                <div><label className="label-nps">OBSERVAÇÕES</label>
                  <input className="input-nps" placeholder="Pix, BBB, etc" value={formData.pagamento_obs} onChange={e => setFormData({...formData, pagamento_obs: e.target.value})} />
                </div>
              </div>
            </div>
          )}

          {formData.categoria_origem === 'Geral' && (
            <div style={{marginBottom:'25px', background:'#FEF2F2', padding:'20px', borderRadius:'15px', border:'1px solid #FECACA'}}>
              <h3 style={{fontSize:'14px', fontWeight:'900', color:'#EF4444', marginBottom:'15px', textTransform:'uppercase'}}>📝 Detalhes da Despesa</h3>
              <div><label className="label-nps">MOTIVO / DESCRIÇÃO COMPLETA</label>
                <textarea className="input-nps" rows="3" placeholder="Descreva o motivo da despesa" value={formData.saida_desc} onChange={e => setFormData({...formData, saida_desc: e.target.value})} />
              </div>
            </div>
          )}

          <div style={{display:'flex', gap:'10px'}}>
            <button type="submit" className="btn-nps" style={{flex:1, padding:'20px', fontSize:'16px'}}>SALVAR LANÇAMENTO</button>
          </div>
        </form>
      </div>
    </div>
  );
}
