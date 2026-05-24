import React from 'react';

function Header() {
  return (
    <header style={{
      backgroundColor: '#1e293b',
      color: 'white',
      padding: '15px 24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderBottom: '2px solid #0f172a'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span style={{ fontSize: '24px' }}>⚙️</span>
        <h1 style={{ margin: 0, fontSize: '20px', fontWeight: 'bold', letterSpacing: '0.5px' }}>AutoPartes Madrid <span style={{fontSize: '12px', color: '#38bdf8'}}>ERP-LIGHT v1.0</span></h1>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        <span style={{ fontSize: '14px', backgroundColor: '#334155', padding: '6px 12px', borderRadius: '20px' }}>🌐 Conexión Sincronizada</span>
      </div>
    </header>
  );
}

export default Header;