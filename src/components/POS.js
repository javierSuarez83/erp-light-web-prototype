import React, { useState } from 'react';
import { mockProducts } from '../data/mockProducts';

function POS() {
  const [carrito, setCarrito] = useState([]);
  const [busqueda, setBusqueda] = useState('');

  const productosFiltrados = mockProducts.filter(p =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    p.codigo.toLowerCase().includes(busqueda.toLowerCase())
  );

  const agregarAlCarrito = (producto) => {
    if (producto.stock === 0) {
      alert("Error: No hay stock disponible de este repuesto.");
      return;
    }
    const existe = carrito.find(item => item.id === producto.id);
    if (existe) {
      if (existe.cantidad >= producto.stock) {
        alert(`Stock insuficiente: solo quedan ${producto.stock} unidades.`);
        return;
      }
      setCarrito(carrito.map(item => item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item));
    } else {
      setCarrito([...carrito, { ...producto, cantidad: 1 }]);
    }
  };

  const calcularTotal = () => carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);

  return (
    <div>
      <h2>Punto de Venta (POS)</h2>
      <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
        
        {/* Panel de Búsqueda */}
        <div style={{ flex: 1, backgroundColor: 'white', padding: '20px', borderRadius: '6px' }}>
          <input
            type="text"
            placeholder="Buscar por código o nombre de repuesto..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            style={{ width: '100%', padding: '10px', boxSizing: 'border-box', marginBottom: '15px', borderRadius: '4px', border: '1px solid #cbd5e1' }}
          />
          <h4 style={{margin: '10px 0'}}>Repuestos Disponibles</h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {productosFiltrados.map(p => (
              <li key={p.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f1f5f9', alignItems: 'center' }}>
                <div>
                  <strong>[{p.codigo}] {p.nombre}</strong><br/>
                  <small style={{color: '#64748b'}}>Stock: {p.stock} u. | Marca: {p.marca}</small>
                </div>
                <button className="btn btn-primary" onClick={() => agregarAlCarrito(p)}>Agregar</button>
              </li>
            ))}
          </ul>
        </div>

        {/* Panel de Facturación */}
        <div style={{ width: '380px', backgroundColor: 'white', padding: '20px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
          <h4>Carrito de Compras</h4>
          {carrito.length === 0 ? <p style={{color: '#94a3b8'}}>No hay artículos en la factura.</p> : (
            <>
              <div style={{ maxHeight: '200px', overflowY: 'auto', marginBottom: '15px' }}>
                {carrito.map(item => (
                  <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '8px', borderBottom: '1px solid #f8fafc', paddingBottom: '4px' }}>
                    <span>{item.nombre} (x{item.cantidad})</span>
                    <strong>${(item.precio * item.cantidad).toLocaleString()}</strong>
                  </div>
                ))}
              </div>
              <div style={{ borderTop: '2px solid #e2e8f0', paddingTop: '15px', marginBottom: '15px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 'bold' }}>
                  <span>Total:</span>
                  <span>${calcularTotal().toLocaleString()} COP</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button className="btn btn-success" style={{ flex: 1 }} onClick={() => { alert("Factura emitida exitosamente."); setCarrito([]); }}>Pagar (F2)</button>
                <button className="btn btn-danger" onClick={() => setCarrito([])}>Vaciar</button>
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
}

export default POS;