import { useMemo } from 'react';

export function useDashboardStats(clients, filters) {
  const filteredClients = useMemo(() => {
    if (!clients?.length) return [];

    return clients.filter(client => {
      if (filters?.search) {
        const search = filters.search.toLowerCase();
        const match =
          client.nome?.toLowerCase().includes(search) ||
          client.cpf?.includes(search) ||
          client.contato?.includes(search);

        if (!match) return false;
      }

      if (filters?.status && filters.status !== 'Todos' && client.status !== filters.status) {
        return false;
      }

      if (filters?.area && filters.area !== 'Todos' && client.area_direito !== filters.area) {
        return false;
      }

      if (filters?.activeTab === 'clientes' && client.categoria_origem !== 'Cliente') {
        return false;
      }

      if (filters?.activeTab === 'administrativo' && (client.categoria_origem !== 'Cliente' || client.tipo_processo !== 'Administrativo')) {
        return false;
      }

      if (filters?.activeTab === 'judicial' && (client.categoria_origem !== 'Cliente' || client.tipo_processo !== 'Judicial')) {
        return false;
      }

      return true;
    });
  }, [clients, filters]);

  const stats = useMemo(() => {
    const total = filteredClients.length;

    const byStatus = filteredClients.reduce((acc, client) => {
      acc[client.status] = (acc[client.status] || 0) + 1;
      return acc;
    }, {});

    const income = filteredClients.reduce((acc, r) => {
      const pagas = r.parcelas_detalhe?.filter(p => p.status === 'Pago').reduce((s, p) => s + (Number(p.valor) || 0), 0) || 0;
      const avulso = (r.categoria_origem === 'Geral' && !r.saida_valor) ? (Number(r.honorarios_valor) || 0) : 0;
      return acc + pagas + (Number(r.valor_entrada || 0)) + avulso;
    }, 0);
    const expenses = filteredClients.reduce((acc, r) => acc + (Number(r.saida_valor) || 0), 0);
    const pendingMoney = filteredClients.reduce((acc, r) => acc + (r.parcelas_detalhe?.filter(p => p.status === 'Pendente').reduce((s, p) => s + (Number(p.valor) || 0), 0) || 0), 0);

    return {
      total,
      byStatus,
      income,
      expenses,
      pending: pendingMoney,
      balance: income - expenses,
    };
  }, [filteredClients]);

  return {
    filteredClients,
    stats,
  };
}