import React, { useState, useMemo } from 'react';
import { X } from 'lucide-react';
import { legalOptions } from '../data/legalOptions';
import { legalIntelligence } from '../data/legalIntelligence';
import { taskTemplates } from '../data/taskTemplates';

const AREAS_DIREITO = ["Previdenciário", "Trabalhista", "Civil", "Família", "Penal", "Consumidor", "Empresarial", "Tributário", "Imobiliário", "Administrativo", "Constitucional", "Ambiental", "Digital / LGPD"];

const getFasesByTipo = (tipo) => {
  const tipoNormalizado = tipo ? tipo.toLowerCase() : '';
  switch(tipoNormalizado) {
    case 'judicial': return ["Inicial", "Conhecimento", "Instrução", "Sentença", "Recurso", "Cumprimento de Sentença", "Arquivado"];
    case 'administrativo': return ["Protocolo", "Em análise", "Exigência", "Perícia", "Deferido", "Indeferido", "Recurso Administrativo", "Encerrado"];
    case 'extrajudicial': return ["Notificação", "Mediação", "Conciliação", "Acordo Firmado", "Desistência"];
    case 'consultivo': return ["Análise Documental", "Parecer Emitido", "Orientação Finalizada"];
    default: return [];
  }
};

export function ClientForm({ formData, setFormData, onSave, onClose, isEditing }) {
  // Mapear o nome da área para minúsculas conforme as chaves do legalOptions
  const mapAreaToLegalOptions = (area) => {
    const areaMap = {
      'Previdenciário': 'previdenciario',
      'Trabalhista': 'trabalhista',
      'Civil': 'civel',
      'Família': 'familia',
      'Consumidor': 'consumidor',
      'Administrativo': 'administrativo',
      'Empresarial': 'empresarial',
    };
    return areaMap[area] || area.toLowerCase();
  };

  // Converter tipo_processo para lowercase
  const normalizeTipoProcesso = (tipo) => {
    return tipo ? tipo.toLowerCase() : '';
  };

  // Estados para controlar os selects inteligentes
  const [areaDireito, setAreaDireito] = useState(formData.area_direito || '');
  const [tipoProcesso, setTipoProcesso] = useState(normalizeTipoProcesso(formData.tipo_processo));
  const [tipoAcao, setTipoAcao] = useState(formData.tipo_acao || '');

  // Estados para o novo sistema de parcelas
  const [valorEntrada, setValorEntrada] = useState(formData.valor_entrada || '');
  const [valorParcelado, setValorParcelado] = useState(formData.valor_parcelado || '');
  const [qtdParcelas, setQtdParcelas] = useState(formData.qtd_parcelas || '');
  const [diaVencimento, setDiaVencimento] = useState(formData.dia_vencimento || 10);

  // Descobrir tipos de processo disponíveis para a área selecionada
  const tiposProcessoDisponiveis = useMemo(() => {
    const mapped = mapAreaToLegalOptions(areaDireito);
    const tipos = legalOptions[mapped] ? Object.keys(legalOptions[mapped]) : [];
    
    // Mapear para nomes com primeira letra maiúscula
    return tipos.map(t => ({
      key: t,
      label: t.charAt(0).toUpperCase() + t.slice(1)
    }));
  }, [areaDireito]);

  // Descobrir ações disponíveis para o tipo de processo selecionado
  const acoesDisponiveis = useMemo(() => {
    const mapped = mapAreaToLegalOptions(areaDireito);
    return legalOptions?.[mapped]?.[tipoProcesso] || [];
  }, [areaDireito, tipoProcesso]);

  // Atualizar formData quando os estados mudam
  React.useEffect(() => {
    setFormData(prev => ({
      ...prev,
      area_direito: areaDireito,
      tipo_processo: tipoProcesso,
      tipo_acao: tipoAcao,
      valor_entrada: valorEntrada,
      valor_parcelado: valorParcelado,
      qtd_parcelas: qtdParcelas,
      dia_vencimento: diaVencimento
    }));
  }, [areaDireito, tipoProcesso, tipoAcao, valorEntrada, valorParcelado, qtdParcelas, diaVencimento, setFormData]);
  return (
    <div style={{position:'fixed', top:0, left:0, width:'100vw', height:'100vh', background:'rgba(0,0,0,0.5)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000}}>
      <div className="card" style={{width:'95%', maxWidth:'1000px', maxHeight:'90vh', overflowY:'auto'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'0px', background:'#004077', padding:'25px', color:'white', borderRadius:'24px 24px 0 0'}}>
          <h2 style={{fontSize:'18px', fontWeight:'800'}}>{isEditing ? 'Editar Cliente' : 'Novo Cliente'}</h2>
          <button onClick={onClose} style={{color:'white', background:'none', border:'none', cursor:'pointer'}}><X size={26}/></button>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); onSave(e); }} style={{padding:'25px'}}>

          {/* SEÇÃO: DADOS PESSOAIS */}
          <div style={{marginBottom:'25px'}}>
            <h3 style={{fontSize:'14px', fontWeight:'900', color:'#004077', marginBottom:'15px', textTransform:'uppercase'}}>📋 Dados Pessoais</h3>
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'15px'}}>
              <div><label className="label-nps">NOME COMPLETO *</label>
                <input required className="input-nps" value={formData.nome} onChange={e => setFormData({...formData, nome: e.target.value})} />
              </div>
              <div><label className="label-nps">TELEFONE</label>
                <input 
                  className="input-nps" 
                  value={formData.telefone || formData.contato} 
                  onChange={e => {
                    let valor = e.target.value.replace(/\D/g, '');
                    if (valor.length > 11) valor = valor.slice(0, 11);
                    if (valor.length > 7) {
                      valor = `(${valor.slice(0, 2)}) ${valor.slice(2, 7)}-${valor.slice(7)}`;
                    } else if (valor.length > 2) {
                      valor = `(${valor.slice(0, 2)}) ${valor.slice(2)}`;
                    }
                    setFormData({...formData, contato: valor});
                  }} 
                  placeholder="(11) 99999-9999"
                />
              </div>
            </div>
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:'15px', marginTop:'15px'}}>
              <div><label className="label-nps">CPF / CNPJ</label>
                <input 
                  className="input-nps" 
                  value={formData.cpf} 
                  onChange={e => {
                    let valor = e.target.value.replace(/\D/g, '');
                    if (valor.length > 14) valor = valor.slice(0, 14);
                    // Formatar CPF (11 dígitos)
                    if (valor.length <= 11) {
                      if (valor.length > 9) {
                        valor = `${valor.slice(0, 3)}.${valor.slice(3, 6)}.${valor.slice(6, 9)}-${valor.slice(9)}`;
                      } else if (valor.length > 6) {
                        valor = `${valor.slice(0, 3)}.${valor.slice(3, 6)}.${valor.slice(6)}`;
                      } else if (valor.length > 3) {
                        valor = `${valor.slice(0, 3)}.${valor.slice(3)}`;
                      }
                    } else {
                      // Formatar CNPJ (14 dígitos)
                      if (valor.length > 12) {
                        valor = `${valor.slice(0, 2)}.${valor.slice(2, 5)}.${valor.slice(5, 8)}/${valor.slice(8, 12)}-${valor.slice(12)}`;
                      } else if (valor.length > 8) {
                        valor = `${valor.slice(0, 2)}.${valor.slice(2, 5)}.${valor.slice(5, 8)}/${valor.slice(8)}`;
                      } else if (valor.length > 5) {
                        valor = `${valor.slice(0, 2)}.${valor.slice(2, 5)}.${valor.slice(5)}`;
                      } else if (valor.length > 2) {
                        valor = `${valor.slice(0, 2)}.${valor.slice(2)}`;
                      }
                    }
                    setFormData({...formData, cpf: valor});
                  }} 
                  placeholder="CPF: 000.000.000-00 ou CNPJ: 00.000.000/0000-00"
                />
              </div>
              <div><label className="label-nps">DATA NASCIMENTO</label>
                <input type="date" className="input-nps" value={formData.data_nascimento} onChange={e => setFormData({...formData, data_nascimento: e.target.value})} />
              </div>
              <div><label className="label-nps">ENDEREÇO</label>
                <input className="input-nps" placeholder="Rua, Número, Bairro..." value={formData.endereco} onChange={e => setFormData({...formData, endereco: e.target.value})} />
              </div>
            </div>
          </div>

          {/* SEÇÃO: TIPO DE PROCESSO */}
          <div style={{marginBottom:'25px'}}>
            <h3 style={{fontSize:'14px', fontWeight:'900', color:'#004077', marginBottom:'15px', textTransform:'uppercase'}}>⚖️ Natureza do Caso</h3>
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:'15px'}}>
              <div><label className="label-nps">CATEGORIA</label>
                <select className="input-nps" value={formData.categoria_origem} onChange={e => setFormData({...formData, categoria_origem: e.target.value})}>
                  <option value="Cliente">Cliente</option>
                  <option value="Geral">Geral</option>
                </select>
              </div>
              <div><label className="label-nps">ÁREA DO DIREITO</label>
                <select 
                  className="input-nps" 
                  value={areaDireito} 
                  onChange={(e) => {
                    setAreaDireito(e.target.value);
                    setTipoProcesso('');
                    setTipoAcao('');
                  }}
                >
                  <option value="">Selecione</option>
                  {Object.keys(legalOptions).map((area) => (
                    <option key={area} value={area.charAt(0).toUpperCase() + area.slice(1)}>
                      {area.charAt(0).toUpperCase() + area.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
              <div><label className="label-nps">TIPO DE PROCESSO</label>
                <select
                  className="input-nps"
                  value={tipoProcesso}
                  onChange={(e) => {
                    setTipoProcesso(e.target.value);
                    setTipoAcao('');
                  }}
                  disabled={!areaDireito}
                >
                  <option value="">Selecione</option>
                  {tiposProcessoDisponiveis.map((tipo) => (
                    <option key={tipo.key} value={tipo.key}>
                      {tipo.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:'15px', marginTop:'15px'}}>
              <div><label className="label-nps">TIPO DE AÇÃO</label>
                <select
                  className="input-nps"
                  value={tipoAcao}
                  onChange={(e) => setTipoAcao(e.target.value)}
                  disabled={!tipoProcesso}
                >
                  <option value="">Selecione</option>
                  {acoesDisponiveis.map((acao) => (
                    <option key={acao} value={acao}>
                      {acao}
                    </option>
                  ))}
                </select>
              </div>
              <div><label className="label-nps">FASE CASO</label>
                <select className="input-nps" value={formData.fase_caso} onChange={e => setFormData({...formData, fase_caso: e.target.value})}>
                  {getFasesByTipo(formData.tipo_processo).map(f => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>
              <div><label className="label-nps">STATUS</label>
                <select className="input-nps" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
                  <option value="Aberto">Aberto</option>
                  <option value="Em Andamento">Em Andamento</option>
                  <option value="Fechado">Fechado</option>
                </select>
              </div>
            </div>

            {/* INTELIGÊNCIA: Informações da Ação */}
            {tipoAcao && legalIntelligence[tipoAcao] && (
              <div style={{marginTop:'20px', background:'#F0F9FF', padding:'20px', borderRadius:'15px', border:'2px solid #0EA5E9'}}>
                <h4 style={{fontSize:'13px', fontWeight:'900', color:'#0284C7', marginBottom:'15px', textTransform:'uppercase'}}>💡 Inteligência da Ação</h4>
                
                {/* Documentos */}
                <div style={{marginBottom:'15px'}}>
                  <strong style={{fontSize:'12px', color:'#004077', display:'block', marginBottom:'8px'}}>📄 Documentos Necessários:</strong>
                  <ul style={{marginLeft:'20px', fontSize:'13px', lineHeight:'1.8', color:'#1E293B'}}>
                    {legalIntelligence[tipoAcao].documentos.map((doc) => (
                      <li key={doc}>{doc}</li>
                    ))}
                  </ul>
                </div>

                {/* Próximos Passos */}
                {legalIntelligence[tipoAcao].passos && (
                  <div style={{marginBottom:'15px'}}>
                    <strong style={{fontSize:'12px', color:'#004077', display:'block', marginBottom:'8px'}}>🎯 Próximos Passos:</strong>
                    <ul style={{marginLeft:'20px', fontSize:'13px', lineHeight:'1.8', color:'#1E293B'}}>
                      {legalIntelligence[tipoAcao].passos.map((passo) => (
                        <li key={passo}>{passo}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Prazos */}
                <div style={{marginBottom:'15px', padding:'10px', background:'#E0F2FE', borderRadius:'8px', borderLeft:'4px solid #0EA5E9'}}>
                  <strong style={{fontSize:'12px', color:'#0284C7'}}>⏱️ Prazo Médio:</strong>
                  <p style={{fontSize:'13px', color:'#1E293B', margin:'5px 0 0 0'}}>{legalIntelligence[tipoAcao].prazo}</p>
                </div>

                {/* Honorários */}
                <div style={{padding:'10px', background:'#F0FDF4', borderRadius:'8px', borderLeft:'4px solid #22C55E'}}>
                  <strong style={{fontSize:'12px', color:'#15803D'}}>💰 Honorários Sugeridos:</strong>
                  <p style={{fontSize:'13px', color:'#1E293B', margin:'5px 0 0 0'}}>{legalIntelligence[tipoAcao].honorarios}</p>
                </div>
              </div>
            )}
          </div>

          {/* SEÇÃO: ATENDIMENTO */}
          <div style={{marginBottom:'25px'}}>
            <h3 style={{fontSize:'14px', fontWeight:'900', color:'#004077', marginBottom:'15px', textTransform:'uppercase'}}>📅 Atendimento</h3>
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:'15px'}}>
              <div><label className="label-nps">DATA COMPARECIMENTO</label>
                <input type="date" className="input-nps" value={formData.data_comparecimento || ''} onChange={e => setFormData({...formData, data_comparecimento: e.target.value})} />
              </div>
              <div><label className="label-nps">DATA RETORNO</label>
                <input type="date" className="input-nps" value={formData.data_retorno || ''} onChange={e => setFormData({...formData, data_retorno: e.target.value})} />
              </div>
              <div><label className="label-nps">PRIMEIRA CONSULTA?</label>
                <div style={{display:'flex', alignItems:'center', gap:'10px', marginTop:'10px'}}>
                  <input type="checkbox" checked={formData.is_primeira_consulta} onChange={e => setFormData({...formData, is_primeira_consulta: e.target.checked})} />
                  Sim
                </div>
              </div>
            </div>
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'15px', marginTop:'15px'}}>
              <div><label className="label-nps">DOR / PROBLEMA</label>
                <textarea className="input-nps" rows="2" value={formData.dor} onChange={e => setFormData({...formData, dor: e.target.value})} />
              </div>
              <div><label className="label-nps">OBJETIVO DA CAUSA</label>
                <textarea className="input-nps" rows="2" value={formData.objetivo} onChange={e => setFormData({...formData, objetivo: e.target.value})} />
              </div>
            </div>
          </div>

          {/* AVISO: Tarefas que serão criadas */}
          {tipoAcao && taskTemplates[tipoAcao] && (
            <div style={{marginBottom:'25px', background:'#FFF8E1', padding:'20px', borderRadius:'15px', border:'2px solid #FFB800'}}>
              <h4 style={{fontSize:'13px', fontWeight:'900', color:'#FF6B00', marginBottom:'12px', textTransform:'uppercase'}}>✅ {taskTemplates[tipoAcao].length} Tarefas Automáticas</h4>
              <p style={{fontSize:'12px', color:'#7B5F00', marginBottom:'12px'}}>
                Ao salvar este processo, o sistema criará automaticamente {taskTemplates[tipoAcao].length} tarefas pré-configuradas:
              </p>
              <div style={{display:'flex', flexWrap:'wrap', gap:'8px'}}>
                {taskTemplates[tipoAcao].map((tarefa, idx) => (
                  <span key={idx} style={{
                    background:'#FF6B00',
                    color:'white',
                    padding:'6px 12px',
                    borderRadius:'8px',
                    fontSize:'11px',
                    fontWeight:'600'
                  }}>
                    ✓ {tarefa}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div style={{marginBottom:'25px', background:'#F0FDFA', padding:'20px', borderRadius:'15px', border:'1px solid #A7F3D0'}}>
            <h3 style={{fontSize:'14px', fontWeight:'900', color:'#00A88F', marginBottom:'15px', textTransform:'uppercase'}}>💰 Honorários e Parcelas</h3>
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'15px'}}>
              <div><label className="label-nps">VALOR DE ENTRADA</label>
                <input type="number" step="0.01" className="input-nps" value={valorEntrada} onChange={e => setValorEntrada(e.target.value)} placeholder="Ex: 500" />
              </div>
              <div><label className="label-nps">VALOR A PARCELAR</label>
                <input type="number" step="0.01" className="input-nps" value={valorParcelado} onChange={e => setValorParcelado(e.target.value)} placeholder="Ex: 5000" />
              </div>
              <div><label className="label-nps">QUANTIDADE DE PARCELAS</label>
                <input type="number" className="input-nps" value={qtdParcelas} onChange={e => setQtdParcelas(e.target.value)} placeholder="Ex: 5" />
              </div>
              <div><label className="label-nps">DIA DO VENCIMENTO</label>
                <input type="number" className="input-nps" value={diaVencimento} onChange={e => setDiaVencimento(e.target.value)} min="1" max="31" />
              </div>
            </div>
          </div>

          <button type="submit" className="btn-nps" style={{width:'100%', padding:'20px', fontSize:'16px'}}>SALVAR NO BANCO DE DADOS</button>
        </form>
      </div>
    </div>
  );
}