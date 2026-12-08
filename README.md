# Nexora

Proyecto realizado para el examen final de Desarrollo Web y Móvil.

Nexora es una tienda online que permite ver productos tecnológicos, agregarlos al carrito y realizar compras utilizando Mercado Pago Sandbox.

## Tecnologías

- React
- NestJS
- PostgreSQL
- Mercado Pago
- Swagger
- Ngrok

## Cómo ejecutar el proyecto

Primero clonar el repositorio:

```bash
git clone https://github.com/patrox219-lgtm/Nexora.git
cd Nexora
```

Crear una base de datos en PostgreSQL llamada `nexora`.

### Backend

```bash
cd backend
npm install
```

Crear un archivo `.env` con los siguientes datos:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=tu_contraseña
DB_DATABASE=nexora

MP_ACCESS_TOKEN=tu_token_de_prueba
MP_WEBHOOK_SECRET=tu_clave_webhook
MP_WEBHOOK_URL=https://tu-url-ngrok/api/pagos/webhook

FRONTEND_URL=http://localhost:5173
FRONTEND_ORIGIN=http://localhost:5173
```

Iniciar el backend:

```bash
npm run start:dev
```

Las tablas se crean automáticamente. Se deben agregar productos a la tabla productos para tener un catálogo.

### Frontend

Desde otra terminal, ingresar a la carpeta frontend:

```bash
cd frontend
npm install
npm run dev
```

### Ngrok y Mercado Pago

Ejecutar en otra terminal:

```bash
ngrok http http://127.0.0.1:3000
```

Configurar la URL de ngrok en Mercado Pago con la ruta `/api/pagos/webhook`.

Actualizar la URL y la clave del webhook en el `.env` y reiniciar el backend.

Para realizar los pagos se utilizan cuentas y credenciales de prueba.

## Funcionamiento

El usuario agrega productos al carrito, genera una orden y realiza el pago en Mercado Pago. Una vez aprobado, el webhook permite actualizar el estado de la compra en la base de datos.

## Enlaces locales

- Aplicación: http://localhost:5173
- API: http://localhost:3000/api
- Swagger: http://localhost:3000/docs

## Autor

Patricio Cabrera


Examen Final - Desarrollo Web y Móvil.
