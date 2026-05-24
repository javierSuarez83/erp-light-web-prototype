import React from 'react';
import { mockProducts } from '../data/mockProducts';

function Dashboard() {
  const productosCriticos = mockProducts.filter(p => p.stock <= p.stockMinimo).length;

  return (
    <div>
      <h2>Dashboard de Gestión Estratégica</h2>
      <p style={{ color: '#64748b' }}>Métricas en tiempo real para la toma de decisiones administrativas.</p>
      
      <div className="grid-cards">
        <div className="card" style={{ borderLeftColor: '#2563eb' }}>
          <h4 style={{ margin: '0 0 10px 0', color: '#64748b' }}>Venta Diaria Estimada</h4>
          <span style={{ fontSize: '24px', fontWeight: 'bold' }}>$1,450,000 COP</span>
        </div>
        <div className="card" style={{ borderLeftColor: '#dc2626' }}>
          <h4 style={{ margin: '0 0 10px 0', color: '#64748b' }}>Alertas de Stock Crítico</h4>
          <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#dc2626' }}>{productosCriticos} Ítems</span>
        </div>
        <div className="card" style={{ borderLeftColor: '#16a34a' }}>
          <h4 style={{ margin: '0 0 10px 0', color: '#64748b' }}>Eficiencia Operativa</h4>
          <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#16a34a' }}>94.2%</span>
        </div>
      </div>

      <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '6px', marginTop: '20px' }}>
        <h3>Análisis ABC de Inventario (Rotación de Repuestos)</h3>
        <table className="custom-table">
          <thead>
            http:// {/* El CSS maneja los encabezados en negrita y alineación uniforme */}
            <tr>
              <th>Clasificación</th>
              <th>Categoría de Autoparte</th>
              <th>Porcentaje de Ventas</th>
              <th>Estrategia de Control</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Clase A (Alta Rotación)</strong></td>
              <td>Frenos y Motor</td>
              <td>75%</td>
              <td>Control riguroso y stock de seguridad continuo</td>
            </tr>
            <tr>
              <td><strong>Clase B (Rotación Media)</strong></td>
              <td>Filtros y Suspensión</td>
              <td>18%</td>
              <td>Revisiones periódicas y pedidos automatizados</td>
            </tr>
            <tr>
              <td><strong>Clase C (Baja Rotación)</strong></td>
              <td>Componentes Eléctricos Especializados</td>
              <td>7%</td>
              <td>Stock mínimo bajo pedido específico</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;