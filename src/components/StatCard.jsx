import React from 'react';

export function StatCard({ title, value, icon: Icon, color }) {
  return (
    <div style={{background:'white', padding:'25px', borderRadius:'24px', border:'1px solid #E2E8F0', display:'flex', alignItems:'center', justifyContent:'space-between'}}>
      <div><p className="label-nps">{title}</p><h3 style={{fontSize:'18px', fontWeight:'900', color:'#004077', marginTop:'5px'}}>{value}</h3></div>
      <div style={{padding:'15px', borderRadius:'15px', color:'white', background: color}}>{Icon && <Icon size={22} />}</div>
    </div>
  );
}