import React, { useMemo } from 'react';
import { StatCard } from '../components/StatCard';
import { BarChart3, Clock, CheckCircle2, AlertCircle, Users } from 'lucide-react';

export default function Produtividade({ records = [] }) {
  const today = new Date().toISOString().split('T')[0];

  const metrics = useMemo(() => {
    const totalTarefas = records.reduce(
      (acc, proc) => acc + (proc.tarefas?.length || 0),
      0
    );

    const concluidas = records.reduce(
      (acc, proc) => acc + (proc.tarefas?.filter(t => t.concluida).length || 0),
      0
    );

    const pendentes = totalTarefas - concluidas;

    const processosAtrasados = records.filter(r => r.data_prazo && r.data_prazo < today && r.status !== 'Fechado').length;

    const porArea = {};
    records.forEach(p => {
      const area = p.area_direito || 'Não definida';
      porArea[area] = (porArea[area] || 0) + 1;
    });

    const novosClientesMes = records.filter(r => {
      const created = r.createdAt || r.data_registro || r.created_at;
      if (!created) return false;
      const d = new Date(created);
      const now = new Date();
      return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
    }).length;

    const acoes = records.reduce((acc, r) => {
      const key = r.tipo_acao || 'Não informado';
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});

    // tempo médio: média de (updatedAt - createdAt) para registros fechados
    const durations = records
      .filter(r => (r.createdAt || r.data_registro) && r.updatedAt)
      .map(r => (new Date(r.updatedAt) - new Date(r.createdAt || r.data_registro)) / (1000 * 60 * 60 * 24));
    const tempoMedioConclusao = durations.length ? (durations.reduce((s, v) => s + v, 0) / durations.length).toFixed(1) : 'N/A';

    return { totalTarefas, concluidas, pendentes, processosAtrasados, porArea, novosClientesMes, acoes, tempoMedioConclusao };
  }, [records, today]);

  return (
    <div style={{display:'flex', flexDirection:'column', gap:30}}>
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(200px,1fr))', gap:20}}>
        <StatCard title="Total de tarefas" value={metrics.totalTarefas} icon={Users} color="#004077" />
        <StatCard title="Concluídas" value={metrics.concluidas} icon={CheckCircle2} color="#10B981" />
        <StatCard title="Pendentes" value={metrics.pendentes} icon={AlertCircle} color="#F59E0B" />
        <StatCard title="Atrasadas (prazos)" value={metrics.processosAtrasados} icon={Clock} color="#EF4444" />
        <StatCard title="Novos clientes (mês)" value={metrics.novosClientesMes} icon={BarChart3} color="#00A88F" />
        <StatCard title="Tempo médio (dias)" value={metrics.tempoMedioConclusao} icon={Clock} color="#004077" />
      </div>

      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:20}}>
        <div className="card">
          <h3 className="label-nps">Processos por área</h3>
          <div style={{marginTop:12}}>
            {Object.entries(metrics.porArea).sort((a,b) => b[1]-a[1]).map(([area, total]) => (
              <p key={area} style={{margin:'6px 0', fontWeight:700}}>{area}: {total}</p>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="label-nps">Ações mais vendidas</h3>
          <div style={{marginTop:12}}>
            {Object.entries(metrics.acoes).sort((a,b) => b[1]-a[1]).map(([acao, total]) => (
              <p key={acao} style={{margin:'6px 0', fontWeight:700}}>{acao}: {total}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
