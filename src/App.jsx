import React, { useState, useEffect, useMemo } from 'react';
import { taskTemplates } from "./data/taskTemplates";

import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, collection, addDoc } from 'firebase/firestore';
import { useAuth } from './hooks/useAuth';
import { useClients } from './hooks/useClients';
import { useDashboardStats } from './hooks/useDashboardStats';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ClientsTable } from './components/ClientsTable';
import { ClientForm } from './components/ClientForm';
import { TaskChecklist } from './components/TaskChecklist';
import { StatCard } from './components/StatCard';
import Produtividade from './pages/Produtividade';
import Recibos from './pages/Recibos';
import { 
  LayoutDashboard, Users, Gavel, DollarSign, Calendar as CalendarIcon, FileText, Plus, Search, 
  Clock, CheckCircle2, AlertCircle, ChevronRight, Trash2, X, ChevronLeft,
  Printer, Pencil, Phone, History, Briefcase, TrendingUp, Target, Wallet, 
  ArrowDownCircle, MapPin, Cake, Star, StickyNote, BarChart3, ClipboardList, Banknote, 
  Scale, ShieldCheck, FileSearch, Layers, Activity
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend, ComposedChart, Line
} from 'recharts';

// --- CONFIGURAÇÃO DO SEU FIREBASE (npsa-cc453) ---
const firebaseConfig = {
  apiKey: "AIzaSyD0y2jgRFTl4G_hbKFm8u11VIzKzf73Gw0",
  authDomain: "npsa-cc453.firebaseapp.com",
  projectId: "npsa-cc453",
  storageBucket: "npsa-cc453.firebasestorage.app",
  messagingSenderId: "313943145402",
  appId: "1:313943145402:web:0a98ce94d33210c71ffb83",
  measurementId: "G-X8PME2953D"
};

const firebaseApp = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const appId = "nps_advocacia_vfinal_prod"; 

// --- ENUMS ---
const AREAS_DIREITO = ["Previdenciário", "Trabalhista", "Civil", "Família", "Penal", "Consumidor", "Empresarial", "Tributário", "Imobiliário", "Administrativo", "Constitucional", "Ambiental", "Digital / LGPD"];
const BENEFICIOS_ADMIN = ["Benefício por incapacidade", "Perícia médica", "BPC LOAS – Idade", "BPC LOAS – Deficiência", "Aposentadoria por idade", "Pensão por morte", "Perícia inicial", "Reabilitação", "Processo administrativo", "Prorrogação"];
const NATUREZA_OPCOES = ["Judicial", "Administrativo", "Extrajudicial", "Consultivo"];
const FASES = {
    Judicial: ["Inicial", "Conhecimento", "Instrução", "Sentença", "Recurso", "Cumprimento de Sentença", "Arquivado"],
    Administrativo: ["Protocolo", "Em análise", "Exigência", "Perícia", "Deferido", "Indeferido", "Recurso Administrativo", "Encerrado"],
    Extrajudicial: ["Notificação", "Mediação", "Conciliação", "Acordo Firmado", "Desistência"],
    Consultivo: ["Análise Documental", "Parecer Emitido", "Orientação Finalizada"]
};

const initialForm = {
    categoria_origem: 'Cliente', tipo_processo: 'Judicial', area_direito: 'Previdenciário', fase_caso: 'Inicial',
    nome: '', cpf: '', contato: '', status: 'Aberto', tipo_acao: '', dor: '', objetivo: '', processo_num: '', vara_forum: '',
    data_nascimento: '', endereco: '', is_primeira_consulta: false,
    data_captura: '', beneficios: [], observacoes_admin: '', data_protocolo: '', orgao_responsavel: 'INSS',
    honorarios_valor: '', honorarios_metodo: 'Pix', honorarios_parcelas: '1',
    pagamento_obs: '', parcelas_detalhe: [], saida_valor: '', saida_desc: '', data_registro: '', data_prazo: '',
    tarefas: [],
    valor_entrada: '', valor_parcelado: '', qtd_parcelas: '', dia_vencimento: 10, valor_contrato: ''
};

export default function App() {
  const { user, loading, login, logout } = useAuth(firebaseApp);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const {
    clients: allClients,
    addClient,
    updateClient,
    deleteClient
  } = useClients(firebaseApp, appId, user);
  const [selectedClient, setSelectedClient] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Todos');
  const [areaFilter, setAreaFilter] = useState('Todos');
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '', type: 'success' });
  const [formData, setFormData] = useState(initialForm);

  // Estados do Calendário
  const [viewDate, setViewDate] = useState(new Date());
  const [selectedCalendarDay, setSelectedCalendarDay] = useState(null);

  const filters = { search: searchTerm, status: statusFilter, area: areaFilter, activeTab };

  // 1. Estilos Injetados
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
      * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Plus Jakarta Sans', sans-serif; }
      body { background: #F1F5F9; color: #1E293B; overflow: hidden; }
      .app-layout { display: flex; height: 100vh; width: 100vw; overflow: hidden; }
      .sidebar { background: #004077; color: white; width: 260px; height: 100vh; display: flex; flex-direction: column; flex-shrink: 0; z-index: 1000; box-shadow: 10px 0 30px rgba(0,0,0,0.1); }
      .main-view { flex-grow: 1; overflow-y: auto; padding: 40px; background: #F8FAFC; padding-bottom: 120px; }
      .card { background: white; border-radius: 24px; padding: 28px; border: 1px solid #E2E8F0; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02); }
      .btn-nps { background: #00A88F; color: white; border: none; padding: 12px 20px; border-radius: 12px; font-weight: 700; cursor: pointer; transition: 0.2s; font-size: 14px; display: flex; align-items: center; gap: 8px; justify-content: center; }
      .input-nps { background: #F8FAFC; border: 2px solid #E2E8F0; padding: 14px; border-radius: 14px; width: 100%; font-weight: 600; color: #1E293B !important; font-size: 14px; outline: none; }
      .input-nps:focus { border-color: #00A88F; background: white; }
      .label-nps { font-size: 11px; font-weight: 800; color: #94A3B8; text-transform: uppercase; margin-bottom: 6px; display: block; letter-spacing: 0.5px; }
      .badge { padding: 6px 12px; border-radius: 10px; font-size: 10px; font-weight: 900; text-transform: uppercase; display: inline-block; }
      .badge-pago { background: #10B981; color: white; } 
      .badge-pendente { background: #EF4444; color: white; } 
      .badge-aberto { background: #2563EB; color: white; } 
      .badge-em { background: #F59E0B; color: white; } 
      .badge-fechado { background: #065F46; color: white; }
      .search-bar { background: white; border: 2px solid #E2E8F0; border-radius: 16px; display: flex; align-items: center; padding: 4px 18px; gap: 12px; width: 100%; max-width: 550px; margin-bottom: 20px; }
      .search-input { border: none; outline: none; padding: 12px 0; font-weight: 700; width: 100%; color: #004077 !important; background: transparent; }
      .sidebar-item { display: flex; align-items: center; gap: 12px; padding: 14px 20px; border-radius: 12px; color: rgba(255,255,255,0.6); border: none; background: transparent; cursor: pointer; transition: 0.2s; width: 100%; text-align: left; font-weight: 700; }
      .sidebar-item.active { background: #00A88F; color: white; box-shadow: 0 4px 12px rgba(0, 168, 143, 0.3); }
      .modal-overlay { position: fixed; inset: 0; background: rgba(0,21,41,0.85); backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center; z-index: 2000; padding: 20px; }
      .modal-card { background: white; width: 100%; max-width: 950px; border-radius: 32px; overflow: hidden; max-height: 90vh; display: flex; flex-direction: column; }
      table { width: 100%; border-collapse: collapse; }
      table th { text-align: left; padding: 20px; font-size: 11px; text-transform: uppercase; color: #94A3B8; border-bottom: 1px solid #F1F5F9; font-weight: 800; }
      table td { padding: 20px; border-bottom: 1px solid #F1F5F9; font-size: 14px; }
      tr:hover { background: #F8FAFC; cursor: pointer; }
      .notify { position: fixed; top: 30px; right: 30px; padding: 20px 32px; border-radius: 20px; z-index: 9999; color: white; font-weight: 800; box-shadow: 0 20px 40px rgba(0,0,0,0.15); animation: slideIn 0.4s ease-out; }
      @keyframes slideIn { from { transform: translateY(-100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
      
      /* REMOVER SETAS DE NUMBER INPUT */
      input[type="number"]::-webkit-outer-spin-button, input[type="number"]::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
      input[type="number"] { -moz-appearance: textfield; }
      
      /* CALENDÁRIO GRID */
      .calendar-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 1px; background: #E2E8F0; border: 1px solid #E2E8F0; border-radius: 12px; overflow: hidden; }
      .calendar-day { background: white; min-height: 100px; padding: 10px; transition: 0.2s; cursor: pointer; position: relative; }
      .calendar-day:hover { background: #F8FAFC; }
      .calendar-day.today { background: #F0FDFA; }
      .calendar-day.today span { color: #00A88F; font-weight: 900; }
      .calendar-header-day { background: #F1F5F9; padding: 12px; text-align: center; font-size: 10px; font-weight: 800; color: #94A3B8; text-transform: uppercase; }
      .deadline-dot { width: 6px; height: 6px; border-radius: 50%; display: inline-block; margin-right: 4px; }
    `;
    document.head.appendChild(style);
  }, []);

  const {
    filteredClients: records,
    stats,
  } = useDashboardStats(allClients, filters);

  // --- LÓGICA DO CALENDÁRIO ---
  const calendarDays = useMemo(() => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const days = [];
    // Espaços vazios do mês anterior
    for (let i = 0; i < firstDay; i++) days.push({ day: null });
    // Dias do mês atual
    for (let i = 1; i <= daysInMonth; i++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
        const deadlines = records.filter(r => r.data_prazo === dateStr && r.status !== 'Fechado');
        days.push({ day: i, date: dateStr, deadlines });
    }
    return days;
  }, [viewDate, records]);

  const agendaSummary = useMemo(() => {
      const today = new Date().toISOString().split('T')[0];
      const monthStr = `${viewDate.getFullYear()}-${String(viewDate.getMonth() + 1).padStart(2, '0')}`;
      return {
          hoje: records.filter(r => r.data_prazo === today && r.status !== 'Fechado').length,
          mes: records.filter(r => r.data_prazo?.startsWith(monthStr) && r.status !== 'Fechado').length
      };
  }, [records, viewDate]);

  const financial = useMemo(() => {
    const totalContrato = records.reduce((acc, r) => {
      const v = Number(r.valor_contrato || r.valorContrato || r.honorarios_valor || r.valor_entrada || 0) || 0;
      return acc + v;
    }, 0);

    const totalRecebido = records.reduce((acc, r) => {
      const recebidoField = Number(r.valor_recebido || r.valorRecebido || 0) || 0;
      if (recebidoField) return acc + recebidoField;
      const parcelas = r.parcelas_detalhe?.filter(p => p.status === 'Pago').reduce((s, p) => s + (Number(p.valor) || 0), 0) || 0;
      return acc + parcelas;
    }, 0);

    const aReceber = totalContrato - totalRecebido;

    const faturamentoArea = {};
    records.forEach(p => {
      const area = p.area_direito || p.areaDireito || 'Outros';
      const v = Number(p.valor_contrato || p.valorContrato || p.honorarios_valor || p.valor_entrada || 0) || 0;
      faturamentoArea[area] = (faturamentoArea[area] || 0) + v;
    });

    const clientesComContrato = records.filter(r => Number(r.valor_contrato || r.valorContrato || r.honorarios_valor || r.valor_entrada)).length;
    const ticketMedio = clientesComContrato ? (totalRecebido / clientesComContrato) : null;

    const previsaoExito = records.reduce((acc, r) => {
      const perc = Number(r.percentual_exito || r.percentualExito || 0) || 0;
      const v = Number(r.valor_contrato || r.valorContrato || r.honorarios_valor || 0) || 0;
      return acc + (perc / 100) * v;
    }, 0);

    return { totalContrato, totalRecebido, aReceber, faturamentoArea, ticketMedio, previsaoExito };
  }, [records]);

  const previsaoFaturamento = useMemo(() => {
    const previsao = {};
    const hoje = new Date();

    records.forEach(r => {
      const valorContrato = Number(r.valor_contrato || r.valorContrato || r.honorarios_valor || r.valor_entrada || 0) || 0;

      let recebido = Number(r.valor_recebido || r.valorRecebido || 0) || 0;
      if (!recebido) {
        recebido = r.parcelas_detalhe?.filter(p => p.status === 'Pago').reduce((s, p) => s + (Number(p.valor) || 0), 0) || 0;
      }

      const restante = valorContrato - recebido;
      if (restante <= 0) return;

      for (let i = 0; i < 3; i++) {
        const mes = new Date(hoje.getFullYear(), hoje.getMonth() + i, 1);
        const chave = mes.toLocaleString('pt-BR', { month: 'long', year: 'numeric' });
        previsao[chave] = (previsao[chave] || 0) + restante / 3;
      }
    });

    return previsao;
  }, [records]);

  // --- AÇÕES ---
  const triggerNotify = (m, t = 'success') => {
    setNotification({ show: true, message: m, type: t });
    setTimeout(() => setNotification({ show: false, message: '', type: 'success' }), 3000);
  };

  const gerarParcelasComEntrada = (valorEntrada, valorParcelado, qtdParcelas, diaVencimento = 10) => {
    const hoje = new Date();
    const lista = [];

    valorEntrada = Number(valorEntrada) || 0;
    valorParcelado = Number(valorParcelado) || 0;
    qtdParcelas = Number(qtdParcelas) || 0;

    if (valorEntrada > 0) {
      lista.push({
        numero: 0,
        valor: Number(valorEntrada.toFixed(2)),
        vencimento: hoje.toISOString().split('T')[0],
        status: 'Pago',
        tipo: 'entrada',
      });
    }

    if (qtdParcelas > 0) {
      const valorParcela = valorParcelado / qtdParcelas;

      for (let i = 0; i < qtdParcelas; i++) {
        const data = new Date(hoje.getFullYear(), hoje.getMonth() + i + 1, diaVencimento);
        lista.push({
          numero: i + 1,
          valor: Number(valorParcela.toFixed(2)),
          vencimento: data.toISOString().split('T')[0],
          status: 'Pendente',
          tipo: 'parcela',
        });
      }
    }

    return lista;
  };

  const handleSave = async () => {
    try {
      const dataToSave = { ...formData, updatedAt: new Date().toISOString() };
      
      // Gerar tarefas padrão baseado no tipo de ação
      const tarefasPadrao = taskTemplates[formData.tipo_acao] || [];
      const tarefasGeradas = tarefasPadrao.map((titulo) => ({
        titulo,
        concluida: false,
        criadaEm: new Date().toISOString(),
        atualizadaEm: new Date().toISOString(),
      }));
      
      // Adicionar tarefas ao objeto de dados
      dataToSave.tarefas = tarefasGeradas;
      
      console.log('📋 Tarefas geradas:', tarefasGeradas.length, 'tarefas');
      
      // Nova lógica: gerar parcelas com entrada se informado
      const temValorParcelado = formData.valor_parcelado && Number(formData.valor_parcelado) > 0;
      const temQtdParcelas = formData.qtd_parcelas && Number(formData.qtd_parcelas) > 0;
      
      if (formData.categoria_origem === 'Cliente' && temValorParcelado && temQtdParcelas) {
        const parcelas = gerarParcelasComEntrada(
          Number(formData.valor_entrada) || 0,
          Number(formData.valor_parcelado),
          Number(formData.qtd_parcelas),
          Number(formData.dia_vencimento) || 10
        );
        dataToSave.parcelas_detalhe = parcelas;
        dataToSave.valor_entrada = Number(formData.valor_entrada) || 0;
        dataToSave.valor_parcelado = Number(formData.valor_parcelado);
        dataToSave.qtd_parcelas = Number(formData.qtd_parcelas);
        dataToSave.dia_vencimento = Number(formData.dia_vencimento) || 10;
        // Calcular total de contrato
        dataToSave.valor_contrato = (Number(formData.valor_entrada) || 0) + Number(formData.valor_parcelado);
        console.log('✅ Parcelas geradas:', parcelas.length);
      } else if (formData.categoria_origem === 'Cliente' && formData.honorarios_valor) {
        // Fallback: usar método antigo se não preencher o novo
        const nP = Number(formData.honorarios_parcelas) || 1;
        const vP = (Number(formData.honorarios_valor) / nP).toFixed(2);
        dataToSave.parcelas_detalhe = Array.from({ length: nP }, (_, i) => ({ numero: i+1, valor: vP, status: 'Pendente' }));
        console.log('✅ Parcelas (modo legacy):', nP);
      }
      
      if (isEditing) await updateClient(editId, dataToSave);
      else await addClient({ ...dataToSave, createdAt: new Date().toISOString() });
      
      setShowModal(false);
      setIsEditing(false);
      setFormData(initialForm);
      triggerNotify(`✅ Salvo com ${tarefasGeradas.length} tarefas automáticas!`);
    } catch (err) { 
      console.error('Erro ao salvar:', err);
      triggerNotify("Erro ao salvar!", "error"); 
    }
  };

  const updateParcelaStatus = async (client, parcelaIndex, newStatus) => {
    try {
      const db = getFirestore(firebaseApp);
      const novasParcelas = [...(client.parcelas_detalhe || [])];
      
      if (parcelaIndex >= 0 && parcelaIndex < novasParcelas.length) {
        const hoje = new Date().toISOString().split('T')[0];
        
        novasParcelas[parcelaIndex] = {
          ...novasParcelas[parcelaIndex],
          status: newStatus,
          dataPagamento: newStatus === 'Pago' ? hoje : null
        };
        
        // Atualizar no cliente
        await updateClient(client.id, { ...client, parcelas_detalhe: novasParcelas });
        
        // 🔥 Se marcou como pago, criar recibo automático
        if (newStatus === 'Pago') {
          const parcela = novasParcelas[parcelaIndex];
          await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'recibos'), {
            processoId: client.id,
            clienteNome: client.nome,
            valor: Number(parcela.valor || 0),
            dataPagamento: hoje,
            parcelaNumero: parcela.numero,
            tipo: parcela.tipo || 'parcela',
            vencimento: parcela.vencimento,
            criadoEm: new Date().toISOString()
          });
          triggerNotify('✅ Parcela quitada e recibo gerado!');
        } else {
          triggerNotify('Parcela atualizada!');
        }
      }
    } catch (err) {
      console.error('Erro ao atualizar parcela:', err);
      triggerNotify('Erro ao atualizar parcela', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Apagar permanentemente?")) return;
    try {
      await deleteClient(id);
      if (selectedClient?.id === id) setSelectedClient(null);
      triggerNotify("Removido com sucesso!");
    } catch { triggerNotify("Erro ao apagar.", "error"); }
  };

  const startEdit = (r) => {
    setFormData({ ...r });
    setEditId(r.id);
    setIsEditing(true);
    setShowModal(true);
  };

  if (loading) return <div style={{height:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'#004077', color:'white', fontWeight:'800', fontSize:'24px'}}>NPS ADVOCACIA...</div>;

  if (!user) return (
    <div style={{height:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'#004077', padding:'20px'}}>
      <div style={{background:'white', width:'100%', maxWidth:'400px', borderRadius:'32px', padding:'40px', textAlign:'center', boxShadow:'0 20px 50px rgba(0,0,0,0.3)'}}>
        <div style={{width:'70px', height:'70px', background:'#00A88F', color:'white', borderRadius:'20px', display:'flex', alignItems:'center', justifyCenter:'center', fontSize:'36px', fontWeight:'900', margin:'0 auto 20px'}}>N</div>
        <h2 style={{color:'#004077', fontSize:'24px', fontWeight:'800', marginBottom:'10px'}}>NPS Advocacia</h2>
        <form onSubmit={(e) => { e.preventDefault(); login(email, password); }} style={{display:'flex', flexDirection:'column', gap:'15px'}}>
          <input className="input-nps" type="email" placeholder="E-mail profissional" value={email} onChange={e => setEmail(e.target.value)} required />
          <input className="input-nps" type="password" placeholder="Senha" value={password} onChange={e => setPassword(e.target.value)} required />
          <button type="submit" className="btn-nps" style={{width:'100%', padding:'18px'}}>ENTRAR NO PAINEL</button>
        </form>
      </div>
    </div>
  );

  return (
    <div className="app-layout">
      {notification.show && (
        <div className="notify" style={{background: notification.type === 'success' ? '#10B981' : '#EF4444'}}>
          {notification.message}
        </div>
      )}

      {/* SIDEBAR */}
      <Sidebar onLogout={logout} activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="main-view">
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          setIsEditing={setIsEditing}
          setFormData={setFormData}
          initialForm={initialForm}
          setShowModal={setShowModal}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />
        {activeTab === 'dashboard' && (
          <div style={{display:'flex', flexDirection:'column', gap:'35px'}}>
            <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(220px, 1fr))', gap:'25px'}}>
                <StatCard title="Saldo em Caixa" value={`R$ ${stats.balance.toLocaleString('pt-BR')}`} icon={Wallet} color="#10B981" />
                <StatCard title="Total Saiu" value={`R$ ${stats.expenses.toLocaleString('pt-BR')}`} icon={ArrowDownCircle} color="#EF4444" />
                <StatCard title="Saldo Retido" value={`R$ ${stats.pending.toLocaleString('pt-BR')}`} icon={Clock} color="#F59E0B" />
                <StatCard title="Admin" value={records.filter(r => r.tipo_processo === 'Administrativo' && r.categoria_origem === 'Cliente').length} icon={ClipboardList} color="#00A88F" />
                <StatCard title="Judicial" value={records.filter(r => r.tipo_processo === 'Judicial' && r.categoria_origem === 'Cliente').length} icon={Gavel} color="#004077" />
            </div>
            <div style={{display:'grid', gridTemplateColumns:'1.5fr 1fr', gap:'30px'}} className="grid-resp">
                <div className="card" style={{height:'450px'}}>
                    <h4 className="label-nps">Volume por Área do Direito</h4>
                    <ResponsiveContainer width="100%" height="90%">
                        <BarChart data={AREAS_DIREITO.map(area => ({ area, v: records.filter(r => r.area_direito === area && r.categoria_origem === 'Cliente').length }))}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                            <XAxis dataKey="area" fontSize={9} fontWeight="700" interval={0} angle={-15} />
                            <YAxis fontSize={10} axisLine={false} tickLine={false} />
                            <Tooltip />
                            <Bar dataKey="v" fill="#004077" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="card" style={{height:'450px'}}>
                    <h4 className="label-nps">Fluxo de Caixa Mensal</h4>
                    <ResponsiveContainer width="100%" height="90%">
                        <PieChart>
                          {((stats.income || 0) + (stats.expenses || 0)) > 0 ? (
                            <>
                              <Pie data={[{name: 'Recebido', v: stats.income || 0}, {name: 'Saiu', v: stats.expenses || 0}]} dataKey="v" innerRadius={70} outerRadius={90} paddingAngle={8}>
                                <Cell fill="#10B981" stroke="none" />
                                <Cell fill="#EF4444" stroke="none" />
                              </Pie>
                              <Tooltip />
                              <Legend />
                            </>
                          ) : (
                            <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" style={{fontSize:14, fill:'#64748B'}}>Sem dados financeiros</text>
                          )}
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
          </div>
        )}

        {activeTab === 'produtividade' && (
          <Produtividade records={records} />
        )}

        {activeTab === 'recibos' && (
          <Recibos firebaseApp={firebaseApp} appId={appId} />
        )}

        {activeTab === 'agenda' && (
            <div style={{display:'flex', flexDirection:'column', gap:'30px'}}>
                {/* Barra de Resumo Superior */}
                <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:20}}>
                    <div className="card" style={{borderLeft:'8px solid #2563EB', padding:20}}>
                        <p className="label-nps">Prazos Hoje</p>
                        <h2 style={{fontSize:28, fontWeight:900, color:'#2563EB'}}>{agendaSummary.hoje}</h2>
                    </div>
                    <div className="card" style={{borderLeft:'8px solid #00A88F', padding:20}}>
                        <p className="label-nps">Prazos no Mês ({new Intl.DateTimeFormat('pt-BR', {month: 'long'}).format(viewDate)})</p>
                        <h2 style={{fontSize:28, fontWeight:900, color:'#00A88F'}}>{agendaSummary.mes}</h2>
                    </div>
                </div>

                <div className="card">
                    <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:30}}>
                        <h3 style={{fontWeight:800, textTransform:'uppercase', color:'#004077'}}>{new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(viewDate)}</h3>
                        <div style={{display:'flex', gap:10}}>
                            <button onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1))} className="action-btn"><ChevronLeft size={20}/></button>
                            <button onClick={() => setViewDate(new Date())} className="action-btn" style={{fontSize:10, fontWeight:800}}>HOJE</button>
                            <button onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1))} className="action-btn"><ChevronRight size={20}/></button>
                        </div>
                    </div>

                    <div className="calendar-grid">
                        {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map(d => <div key={d} className="calendar-header-day">{d}</div>)}
                        {calendarDays.map((d, i) => {
                            const isToday = d.date === new Date().toISOString().split('T')[0];
                            return (
                                <div key={i} className={`calendar-day ${isToday ? 'today' : ''}`} onClick={() => setSelectedCalendarDay(d.day ? d : null)}>
                                    <span style={{fontSize:12, fontWeight:700, color: d.day ? '#1E293B' : 'transparent'}}>{d.day}</span>
                                    <div style={{marginTop:8, display:'flex', flexWrap:'wrap', gap:4}}>
                                        {d.deadlines?.map(dl => (
                                            <div key={dl.id} className="deadline-dot" style={{background: dl.tipo_processo === 'Judicial' ? '#2563EB' : '#00A88F'}} title={dl.nome} />
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {selectedCalendarDay && selectedCalendarDay.deadlines.length > 0 && (
                    <div className="card animate-in slide-in-from-bottom" style={{background:'#004077', color:'white'}}>
                        <h4 className="label-nps" style={{color:'#00A88F', marginBottom:20}}>Prazos para o dia {selectedCalendarDay.day}</h4>
                        <div style={{display:'flex', flexDirection:'column', gap:15}}>
                            {selectedCalendarDay.deadlines.map(dl => (
                                <div key={dl.id} onClick={() => { setSelectedClient(dl); setActiveTab('clientes'); }} style={{display:'flex', justifyContent:'space-between', alignItems:'center', background:'rgba(255,255,255,0.05)', padding:15, borderRadius:15, cursor:'pointer'}}>
                                    <div>
                                        <p style={{fontWeight:800, fontSize:14}}>{dl.nome}</p>
                                        <p style={{fontSize:11, opacity:0.7}}>{dl.tipo_processo} • {dl.area_direito}</p>
                                    </div>
                                    <ChevronRight size={18} color="#00A88F" />
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        )}

        {(activeTab === 'clientes' || activeTab === 'administrativo' || activeTab === 'judicial') && (
            <div style={{display:'flex', flexDirection:'column', gap:'25px'}}>
                <div style={{display:'flex', gap:'10px', overflowX:'auto', paddingBottom:'10px'}}>
                    {['Todos', 'Aberto', 'Em Andamento', 'Fechado'].map(s => (
                        <button key={s} onClick={() => setStatusFilter(s)} style={{padding:'10px 18px', borderRadius:'12px', border:'1px solid #E2E8F0', background: statusFilter === s ? '#00A88F' : 'white', color: statusFilter === s ? 'white' : '#64748B', fontWeight:900, cursor:'pointer', fontSize:'12px'}}>{s}</button>
                    ))}
                    <select onChange={(e) => setAreaFilter(e.target.value)} className="input-nps" style={{padding:'10px 18px', width:'200px', fontSize:'12px'}}>
                        <option value="Todos">Todas as Áreas</option>
                        {AREAS_DIREITO.map(a => <option key={a} value={a}>{a}</option>)}
                    </select>
                </div>
                <ClientsTable
                  records={records}
                  selectedClient={selectedClient}
                  setSelectedClient={setSelectedClient}
                  startEdit={startEdit}
                  handleDelete={handleDelete}
                />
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
                            <div><p className="label-nps" style={{color:'#00A88F'}}>CONTATO</p><p style={{fontWeight:'700'}}>{selectedClient.contato || '---'}</p></div>
                            <div><p className="label-nps" style={{color:'#00A88F'}}>ENDEREÇO</p><p style={{fontWeight:'700', fontSize:'13px'}}>{selectedClient.endereco || '---'}</p></div>
                            <div><p className="label-nps" style={{color:'#00A88F'}}>PROTOCOLO/PROCESSO</p><p style={{fontWeight:'700'}}>{selectedClient.processo_num || '---'}</p></div>
                            <div><p className="label-nps" style={{color:'#00A88F'}}>PRAZO RESOLUÇÃO</p><p style={{fontWeight:'700', color:'#10B981'}}>{selectedClient.data_prazo || 'N/A'}</p></div>
                         </div>
                         <div style={{display:'grid', gridTemplateColumns:'1.5fr 1fr', gap:'30px'}} className="grid-resp">
                            <div style={{background:'rgba(0,0,0,0.2)', padding:'30px', borderRadius:'24px', borderLeft:'10px solid #00A88F'}}>
                                {selectedClient.tipo_processo === 'Administrativo' ? (
                                    <>
                                        <p className="label-nps" style={{color:'#00A88F', marginBottom:'10px'}}>BENEFÍCIOS REQUERIDOS</p>
                                        <div style={{display:'flex', flexWrap:'wrap', gap:'8px', marginBottom:'20px'}}>
                                            {selectedClient.beneficios?.map(b => <span key={b} style={{background:'#00A88F', color:'white', padding:'4px 10px', borderRadius:'6px', fontSize:'11px', fontWeight:'700'}}>{b}</span>)}
                                        </div>
                                        <p className="label-nps" style={{color:'#00A88F', marginBottom:'10px'}}>HISTÓRICO (OBSERVAÇÕES)</p>
                                        <p style={{fontSize:'16px', fontStyle:'italic', lineHeight:'1.6'}}>{selectedClient.observacoes_admin || 'Nenhuma observação registrada.'}</p>
                                    </>
                                ) : (
                                    <>
                                        <p className="label-nps" style={{color:'#00A88F', marginBottom:'10px'}}>ESTUDO DO CASO (JUDICIAL)</p>
                                        <p style={{fontSize:'16px', fontStyle:'italic', lineHeight:'1.6'}}>{selectedClient.dor}</p>
                                        <hr style={{margin:'20px 0', opacity:0.1}}/>
                                        <p className="label-nps" style={{color:'#00A88F'}}>OBJETIVO ESTRATÉGICO</p>
                                        <p style={{fontWeight:'700'}}>{selectedClient.objetivo || 'Não definido.'}</p>
                                    </>
                                )}
                            </div>
                            <div style={{background:'rgba(255,255,255,0.05)', padding:'30px', borderRadius:'24px'}}>
                                <p className="label-nps" style={{color:'#00A88F', marginBottom:'20px'}}>PARCELAS</p>
                                {selectedClient.parcelas_detalhe && selectedClient.parcelas_detalhe.length > 0 ? (
                                  <div style={{display:'flex', flexDirection:'column', gap:'12px'}}>
                                    {selectedClient.parcelas_detalhe.map((p, i) => (
                                      <div key={i} style={{display:'flex', justifyContent:'space-between', alignItems:'center', background:'rgba(0,0,0,0.2)', padding:'12px 16px', borderRadius:'10px', border:`1px solid ${p.status === 'Pago' ? '#10B981' : '#FF4500'}`}}>
                                        <div style={{flex:1}}>
                                          <p style={{fontWeight:'700', fontSize:'13px', marginBottom:'4px'}}>
                                            {p.numero === 0 ? '🎯 Entrada' : `${p.numero}ª Parcela`}
                                          </p>
                                          <p style={{fontSize:'12px', color:'#CBD5E1'}}>
                                            R$ {Number(p.valor || 0).toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                                            {' '} • Venc: {p.vencimento}
                                          </p>
                                        </div>
                                        <div style={{display:'flex', alignItems:'center', gap:'12px'}}>
                                          {p.status === 'Pago' ? (
                                            <div style={{textAlign:'right'}}>
                                              <span style={{background:'#10B981', color:'white', padding:'6px 12px', borderRadius:'8px', fontSize:'10px', fontWeight:'800', display:'block'}}>✅ PAGO</span>
                                              <p style={{fontSize:'10px', color:'#CBD5E1', marginTop:'4px'}}>Em {p.dataPagamento || p.vencimento}</p>
                                            </div>
                                          ) : (
                                            <button onClick={() => updateParcelaStatus(selectedClient, i, 'Pago')} style={{padding:'8px 16px', background:'#10B981', color:'white', border:'none', borderRadius:'8px', cursor:'pointer', fontWeight:'700', fontSize:'12px'}}>
                                              ✔ QUITAR
                                            </button>
                                          )}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                ) : (
                                  <p style={{fontSize:'12px', color:'#CBD5E1'}}>Nenhuma parcela registrada</p>
                                )}
                            </div>
                         </div>
                    </div>
                )}

                {selectedClient && selectedClient.tarefas && selectedClient.tarefas.length > 0 && (
                    <div style={{marginTop:'30px'}}>
                        <TaskChecklist 
                            tarefas={selectedClient.tarefas} 
                            processoId={selectedClient.id}
                            onTaskUpdate={(id, tarefas) => {
                                updateClient(id, { ...selectedClient, tarefas });
                            }}
                        />
                    </div>
                )}
            </div>
        )}

        {activeTab === 'financeiro' && (
           <div style={{display:'flex', flexDirection:'column', gap:20}}>
             <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(200px,1fr))', gap:16}}>
               <StatCard title="Total contratado" value={`R$ ${financial.totalContrato.toLocaleString('pt-BR')}`} icon={Banknote} color="#10B981" />
               <StatCard title="Saldo em Caixa" value={`R$ ${financial.totalRecebido.toLocaleString('pt-BR')}`} icon={Wallet} color="#004077" />
               <StatCard title="A receber" value={`R$ ${financial.aReceber.toLocaleString('pt-BR')}`} icon={ArrowDownCircle} color="#EF4444" />
               <StatCard title="Previsão de êxito" value={`R$ ${financial.previsaoExito.toLocaleString('pt-BR')}`} icon={TrendingUp} color="#F59E0B" />
               <StatCard title="Ticket médio" value={financial.ticketMedio ? `R$ ${Number(financial.ticketMedio).toFixed(2)}` : 'N/A'} icon={BarChart3} color="#00A88F" />
             </div>

             <div className="card" style={{padding:0, overflow:'hidden'}}>
             <table>
             <thead style={{background:'#F9FAFB', borderBottom:'1px solid #F1F5F9'}}>
                <tr><th style={{padding:'20px'}}>Descrição / Cliente</th><th style={{padding:'20px', textAlign:'right'}}>Valor Total</th><th style={{padding:'20px', textAlign:'center'}}>Status</th><th style={{padding:'20px', textAlign:'center'}}>Ações</th></tr>
             </thead>
             <tbody>
               {records.filter(r => r.categoria_origem === 'Geral' || r.categoria_origem === 'Cliente').map(r => (
                 <tr key={r.id} style={{borderBottom:'1px solid #F1F5F9'}}>
                   <td data-label="Descrição" onClick={() => { if(r.categoria_origem === 'Cliente'){setSelectedClient(r); setActiveTab('clientes');} }}>
                        <strong>{r.nome}</strong><br/><small style={{color:'#94A3B8'}}>{r.data_registro ? new Date(r.data_registro).toLocaleString() : r.honorarios_metodo} {r.pagamento_obs && `• ${r.pagamento_obs}`}</small>
                   </td>
                   <td data-label="Valor" style={{textAlign:'right', fontWeight:'800', color: r.saida_valor ? '#EF4444' : '#10B981'}}>
                     R$ {Number(r.valor_contrato || r.valorContrato || r.honorarios_valor || r.saida_valor || 0).toLocaleString('pt-BR')}
                   </td>
                   <td data-label="Status" style={{textAlign:'center'}}>{r.saida_valor ? <span className="badge" style={{background:'#EF4444', color:'white'}}>Saiu</span> : <span className="badge badge-pago">Entrada</span>}</td>
                   <td data-label="Ações"><div style={{display:'flex', justifyContent:'center', gap:'10px'}}><button onClick={() => startEdit(r)} className="action-btn"><Pencil size={16}/></button><button onClick={() => handleDelete(r.id)} className="action-btn" style={{color:'#FF4500'}}><Trash2 size={14}/></button></div></td>
                 </tr>
               ))}
             </tbody>
            </table>
          </div>
          <div className="card" style={{marginTop:12}}>
            <h4 className="label-nps">Faturamento por área</h4>
            <div style={{marginTop:12}}>
              {Object.entries(financial.faturamentoArea).sort((a,b)=>b[1]-a[1]).map(([area, valor]) => (
                <p key={area} style={{margin:'6px 0', fontWeight:700}}>{area} → R$ {Number(valor).toLocaleString('pt-BR')}</p>
              ))}
            </div>
          </div>
          <div className="card" style={{marginTop:12}}>
            <h4 className="label-nps">Previsão de faturamento (próximos 3 meses)</h4>
            <div style={{marginTop:12}}>
              {Object.entries(previsaoFaturamento).length > 0 ? (
                Object.entries(previsaoFaturamento).map(([mes, valor]) => (
                  <p key={mes} style={{margin:'6px 0', fontWeight:700}}>{mes} → <strong>R$ {Number(valor).toLocaleString('pt-BR')}</strong></p>
                ))
              ) : (
                <p style={{color:'#64748B'}}>Nenhuma previsão disponível</p>
              )}
            </div>
          </div>
        </div>
        )}
      </main>

      {/* MODAL MESTRE */}
      {showModal && (
        <ClientForm
          formData={formData}
          setFormData={setFormData}
          onSave={handleSave}
          onClose={() => { setShowModal(false); setIsEditing(false); setFormData(initialForm); }}
          isEditing={!!editId}
        />
      )}

    </div>
  );
}