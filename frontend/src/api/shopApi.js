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