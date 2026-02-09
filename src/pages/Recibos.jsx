import React, { useState, useEffect } from 'react';
import { FileText, Download, Share2 } from 'lucide-react';
import { getFirestore, collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { gerarPDFRecibo } from '../utils/gerarPDFRecibo';

export default function Recibos({ firebaseApp, appId }) {
  const [recibos, setRecibos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const db = getFirestore(firebaseApp);
    const ref = collection(db, 'artifacts', appId, 'public', 'data', 'recibos');
    const q = query(ref, orderBy('criadoEm', 'desc'));

    const unsub = onSnapshot(q, snap => {
      const data = snap.docs.map(d => ({
        id: d.id,
        ...d.data()
      }));
      setRecibos(data);
      setLoading(false);
    });

    return () => unsub();
  }, [firebaseApp, appId]);

  if (loading) return <div style={{textAlign: 'center', padding: '40px', color: '#64748B'}}>Carregando recibos...</div>;

  return (
    <div style={{display:'flex', flexDirection:'column', gap:20}}>
      <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:15, marginBottom:20}}>
        <div className="card" style={{borderLeft:'4px solid #10B981'}}>
          <p className="label-nps">Total arrecadado</p>
          <h2 style={{fontSize:'24px', fontWeight:'900', color:'#10B981', marginTop:'10px'}}>
            R$ {recibos.reduce((acc, r) => acc + (Number(r.valor) || 0), 0).toLocaleString('pt-BR', {minimumFractionDigits: 2})}
          </h2>
        </div>
        <div className="card" style={{borderLeft:'4px solid #0EA5E9'}}>
          <p className="label-nps">Recibos gerados</p>
          <h2 style={{fontSize:'24px', fontWeight:'900', color:'#0EA5E9', marginTop:'10px'}}>{recibos.length}</h2>
        </div>
        <div className="card" style={{borderLeft:'4px solid #F59E0B'}}>
          <p className="label-nps">Ticket médio</p>
          <h2 style={{fontSize:'24px', fontWeight:'900', color:'#F59E0B', marginTop:'10px'}}>
            R$ {recibos.length ? (recibos.reduce((acc, r) => acc + (Number(r.valor) || 0), 0) / recibos.length).toFixed(2) : '0'}
          </h2>
        </div>
      </div>

      <div className="card">
        <h3 className="label-nps" style={{marginBottom:'20px'}}>Histórico de Recibos</h3>
        {recibos.length > 0 ? (
          <div style={{display:'flex', flexDirection:'column', gap:'12px'}}>
            {recibos.map(r => (
              <div key={r.id} style={{display:'flex', justifyContent:'space-between', alignItems:'center', background:'#F8FAFC', padding:'16px', borderRadius:'12px', borderLeft:'4px solid #00A88F'}}>
                <div style={{flex:1}}>
                  <p style={{fontWeight:'700', fontSize:'14px', color:'#004077'}}>{r.clienteNome}</p>
                  <p style={{fontSize:'12px', color:'#64748B', marginTop:'4px'}}>
                    {r.tipo === 'entrada' ? '💳 Entrada' : `📄 ${r.parcelaNumero}ª Parcela`}
                    {' '} • Pago em {new Date(r.dataPagamento).toLocaleDateString('pt-BR')}
                  </p>
                </div>
                <div style={{textAlign:'right', marginRight:'20px'}}>
                  <p style={{fontWeight:'900', fontSize:'16px', color:'#10B981'}}>
                    R$ {Number(r.valor).toLocaleString('pt-BR', {minimumFractionDigits: 2})}
                  </p>
                </div>
                <div style={{display:'flex', gap:'8px'}}>
                  <button 
                    onClick={() => gerarPDFRecibo(r)}
                    style={{padding:'8px', background:'#E0F2FE', border:'none', borderRadius:'8px', cursor:'pointer', color:'#0284C7'}} 
                    title="Baixar PDF"
                  >
                    <Download size={18} />
                  </button>
                  <button style={{padding:'8px', background:'#F0FDF4', border:'none', borderRadius:'8px', cursor:'pointer', color:'#10B981'}} title="Compartilhar">
                    <Share2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{textAlign:'center', padding:'40px', color:'#94A3B8'}}>
            <FileText size={48} style={{marginBottom:'12px', opacity:0.5}} />
            <p>Nenhum recibo gerado ainda</p>
            <p style={{fontSize:'12px'}}>Recibos aparecem aqui quando você quita parcelas</p>
          </div>
        )}
      </div>
    </div>
  );
}
