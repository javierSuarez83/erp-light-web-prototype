import React from 'react';
import { mockProducts } from '../data/mockProducts';

function StockAlerts() {
  const alertas = mockProducts.filter(p => p.stock <= p.stockMinimo);

  return (
    <div>
      <h2>Alertas de Reabastecimiento de Bodega</h2>
      <p style={{ color: '#64748b' }}>Monitoreo automático de discrepancias y quiebres de inventario.</p>
      
      <table className="custom-table">
        <thead>
          <tr>
            <th>Código</th>
            <th>Descripción del Repuesto</th>
            <th>Stock Físico Actual</th>
            <th>Umbral Mínimo</th>
            <th>Proveedor Sugerido</th>
            <th>Estado</th>
            <th>Acción Requerida</th>
          </tr>
        </thead>
        <tbody>
          {alertas.map(p => (
            <tr key={p.id}>
              <td><code>{p.codigo}</code></td>
              <td>{p.nombre}</td>
              <td style={{ fontWeight: 'bold', color: p.stock === 0 ? '#dc2626' : '#ea580c' }}>{p.stock} unidades</td>
              <td>{p.stockMinimo} unidades</td>
              <td>{p.proveedor}</td>
              <td>
                <span style={{
                  backgroundColor: p.stock === 0 ? '#fee2e2' : '#ffedd5',
                  color: p.stock === 0 ? '#991b1b' : '#9a3412',
                  padding: '4px 8px',
                  borderRadius: '12px',
                  fontSize: '12px',
                  fontWeight: 'bold'
                }}>
                  {p.stock === 0 ? 'Agotado' : 'Stock Crítico'}
                </span>
              </td>
              <td>
                <button className="btn btn-primary" style={{ fontSize: '12px', padding: '6px 12px' }} onClick={() => alert(`Orden de compra generada automáticamente para ${p.proveedor}`)}>
                  Generar Pedido
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StockAlerts;
