import React from 'react';

function Sidebar({ setCurrentPage, currentPage }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard (Admin)', icon: '📊' },
    { id: 'pos', label: 'Punto de Venta (Vendedor)', icon: '🛒' },
    { id: 'stock-alerts', label: 'Alertas de Bodega (Jefe Bodega)', icon: '⚠️' }
  ];

  return (
    <div style={{ width: '260px', backgroundColor: '#0f172a', color: 'white', padding: '20px 10px' }}>
      <h3 style={{ paddingLeft: '10px', color: '#94a3b8', fontSize: '12px', textTransform: 'uppercase' }}>Módulos ERP</h3>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {menuItems.map((item) => (
          <li key={item.id} style={{ marginBottom: '8px' }}>
            <button
              onClick={() => setCurrentPage(item.id)}
              style={{
                width: '100%',
                textAlign: 'left',
                padding: '12px',
                background: currentPage === item.id ? '#1e293b' : 'transparent',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '14px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}
            >
              <span>{item.icon}</span> {item.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;