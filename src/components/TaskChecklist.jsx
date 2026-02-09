import React, { useState, useMemo } from 'react';
import { CheckCircle2, Circle, Trash2 } from 'lucide-react';

export function TaskChecklist({ tarefas = [], onTaskUpdate, processoId }) {
  const [localTarefas, setLocalTarefas] = useState(tarefas);
  const [filterStatus, setFilterStatus] = useState('todas');

  // Sincronizar quando props mudam
  React.useEffect(() => {
    setLocalTarefas(tarefas);
  }, [tarefas, processoId]);

  const tarefasFiltradas = useMemo(() => {
    return localTarefas.map((t, i) => ({ t, i })).filter(({ t }) => {
      if (filterStatus === 'pendentes') return !t.concluida;
      if (filterStatus === 'concluidas') return t.concluida;
      return true;
    });
  }, [localTarefas, filterStatus]);

  const totalTarefas = localTarefas.length;
  const concluidas = useMemo(() => localTarefas.filter(t => t.concluida).length, [localTarefas]);
  const pendentes = totalTarefas - concluidas;
  const percentual = totalTarefas > 0 ? Math.round((concluidas / totalTarefas) * 100) : 0;

  const handleToggleTarefa = (index) => {
    const novasTarefas = [...localTarefas];
    if (index < 0 || index >= novasTarefas.length) return;
    novasTarefas[index] = { ...novasTarefas[index], concluida: !novasTarefas[index].concluida, atualizadaEm: new Date().toISOString() };
    setLocalTarefas(novasTarefas);
    onTaskUpdate?.(processoId, novasTarefas);
  };

  return (
    <div style={{background:'white', borderRadius:'15px', padding:'20px', marginTop:'20px'}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'20px'}}>
        <h3 style={{fontSize:'16px', fontWeight:'900', color:'#004077', margin:0}}>
          ✅ Checklist de Tarefas
        </h3>
        <div style={{
          background:'#F0F9FF',
          padding:'8px 16px',
          borderRadius:'8px',
          fontSize:'12px',
          fontWeight:'700',
          color:'#0284C7'
        }}>
          {concluidas}/{totalTarefas} ({percentual}%)
        </div>
      </div>

      {/* Barra de progresso */}
      <div style={{width:'100%', height:'8px', background:'#E2E8F0', borderRadius:'10px', marginBottom:'20px', overflow:'hidden'}}>
        <div style={{
          width:`${percentual}%`,
          height:'100%',
          background:'linear-gradient(90deg, #0EA5E9, #06B6D4)',
          transition:'width 0.3s ease'
        }}/>
      </div>

      {/* Filtros */}
      <div style={{display:'flex', gap:'10px', marginBottom:'20px'}}>
        <button
          onClick={() => setFilterStatus('todas')}
          style={{
            padding:'8px 16px',
            fontSize:'12px',
            fontWeight:'600',
            border:'none',
            borderRadius:'8px',
            cursor:'pointer',
            background: filterStatus === 'todas' ? '#004077' : '#E2E8F0',
            color: filterStatus === 'todas' ? 'white' : '#1E293B',
            transition:'all 0.2s'
          }}
        >
          Todas ({totalTarefas})
        </button>
        <button
          onClick={() => setFilterStatus('pendentes')}
          style={{
            padding:'8px 16px',
            fontSize:'12px',
            fontWeight:'600',
            border:'none',
            borderRadius:'8px',
            cursor:'pointer',
            background: filterStatus === 'pendentes' ? '#F59E0B' : '#E2E8F0',
            color: filterStatus === 'pendentes' ? 'white' : '#1E293B',
            transition:'all 0.2s'
          }}
        >
          Pendentes ({pendentes})
        </button>
        <button
          onClick={() => setFilterStatus('concluidas')}
          style={{
            padding:'8px 16px',
            fontSize:'12px',
            fontWeight:'600',
            border:'none',
            borderRadius:'8px',
            cursor:'pointer',
            background: filterStatus === 'concluidas' ? '#10B981' : '#E2E8F0',
            color: filterStatus === 'concluidas' ? 'white' : '#1E293B',
            transition:'all 0.2s'
          }}
        >
          Concluídas ({concluidas})
        </button>
      </div>

      {/* Lista de tarefas */}
      <div style={{display:'flex', flexDirection:'column', gap:'10px'}}>
        {tarefasFiltradas.length > 0 ? (
          tarefasFiltradas.map(({ t: tarefa, i: indexOriginal }, idx) => {
            return (
              <div
                key={tarefa.id || indexOriginal || idx}
                style={{
                  display:'flex',
                  alignItems:'center',
                  gap:'12px',
                  padding:'12px',
                  background: tarefa.concluida ? '#F0FDF4' : '#FFFBEB',
                  border: `1px solid ${tarefa.concluida ? '#D1FAE5' : '#FCD34D'}`,
                  borderRadius:'10px',
                  transition:'all 0.2s',
                  opacity: tarefa.concluida ? 0.7 : 1
                }}
              >
                <button
                  onClick={() => handleToggleTarefa(indexOriginal)}
                  style={{
                    background:'none',
                    border:'none',
                    cursor:'pointer',
                    display:'flex',
                    color: tarefa.concluida ? '#10B981' : '#CBD5E1'
                  }}
                >
                  {tarefa.concluida ? (
                    <CheckCircle2 size={24} style={{color:'#10B981'}} />
                  ) : (
                    <Circle size={24} />
                  )}
                </button>
                <span
                  style={{
                    flex:1,
                    fontSize:'14px',
                    color: tarefa.concluida ? '#6B7280' : '#1E293B',
                    textDecoration: tarefa.concluida ? 'line-through' : 'none',
                    fontWeight: tarefa.concluida ? '500' : '600'
                  }}
                >
                  {tarefa.titulo}
                </span>
                {tarefa.concluida && (
                  <span style={{fontSize:'11px', color:'#10B981', fontWeight:'700'}}>
                    ✓ Feito
                  </span>
                )}
              </div>
            );
          })
        ) : (
          <div style={{textAlign:'center', padding:'20px', color:'#94A3B8', fontSize:'14px'}}>
            Nenhuma tarefa {filterStatus === 'todas' ? '' : filterStatus === 'pendentes' ? 'pendente' : 'concluída'}
          </div>
        )}
      </div>

      {/* Resumo */}
      {totalTarefas > 0 && (
        <div style={{
          marginTop:'20px',
          padding:'15px',
          background: percentual === 100 ? '#F0FDF4' : '#F8FAFC',
          borderRadius:'10px',
          fontSize:'12px',
          color:'#475569',
          lineHeight:'1.8',
          borderLeft: `4px solid ${percentual === 100 ? '#10B981' : '#0284C7'}`
        }}>
          <strong style={{color: percentual === 100 ? '#10B981' : '#004077'}}>
            {percentual === 100 ? '🎉 Completo!' : '📊 Resumo:'}
          </strong> 
          <br />
          ✅ {concluidas} concluída(s) | 
          ⏳ {pendentes} pendente(s) | 
          📈 {percentual}% de progresso
        </div>
      )}
    </div>
  );
}
