const API_URL = 'http://localhost:3000/api';

export async function obtenerProductos() {
  const respuesta = await fetch(`${API_URL}/productos`);

  if (!respuesta.ok) {
    throw new Error('Error al obtener los productos');
  }

  return respuesta.json();
}

export async function obtenerProducto(id) {
  const respuesta = await fetch(`${API_URL}/productos/${id}`);

  if (!respuesta.ok) {
    throw new Error('Producto no encontrado');
  }

  return respuesta.json();
}

export async function crearOrden(carrito) {
  const respuesta = await fetch(`${API_URL}/ordenes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      items: carrito.map((item) => ({
        productoId: item.id,
        cantidad: item.cantidad,
      })),
    }),
  });

  if (!respuesta.ok) {
    const error = await respuesta.json();
    throw new Error(
      error.message || 'Error al crear la orden'
    );
  }

  return respuesta.json();
}

export async function crearPreferencia(ordenId) {
  const respuesta = await fetch(
    `${API_URL}/pagos/preferencia/${ordenId}`,
    {
      method: 'POST',
    }
  );

  if (!respuesta.ok) {
    throw new Error('Error al generar el pago');
  }

  return respuesta.json();
}

export async function obtenerOrden(id) {
  const respuesta = await fetch(`${API_URL}/ordenes/${id}`);

  if (!respuesta.ok) {
    throw new Error('Error al consultar la orden');
  }

  return respuesta.json();
}