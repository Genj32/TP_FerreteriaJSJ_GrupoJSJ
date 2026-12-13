# Ferretería JSJ

Sistema web de ventas y gestión de inventario desarrollado como trabajo final para la materia **Plataformas de Desarrollo** (Escuela Da Vinci).

La aplicación cubre el circuito completo de una ferretería: desde la compra online por parte de los clientes hasta la preparación de pedidos, ventas en mostrador y control de stock para el equipo interno.

---

## Stack tecnológico

* **Frontend:** React, React Router, Vite y CSS puro (tema oscuro).
* **Backend:** Node.js con Express.
* **Base de datos:** MySQL (`mysql2`).
* **Autenticación y seguridad:** JWT (`accessToken` y `refreshToken`) con contraseñas hasheadas mediante `bcrypt` y rutas protegidas por rol.

---

## ¿Qué puede hacer cada rol?

### Cliente
* Registrarse e iniciar sesión manteniendo la sesión activa al recargar la página.
* Buscar productos por nombre y filtrar el catálogo por categorías.
* Armar un carrito respetando el stock real disponible en base de datos y confirmar pedidos.
* Revisar el estado de sus compras desde la sección **Mis pedidos**.

### Vendedor
* Ver un resumen rápido del estado del inventario.
* Aprobar o rechazar pedidos pendientes de clientes (al confirmar, el stock se descuenta automáticamente).
* Registrar ventas directas en mostrador y consultar el historial de operaciones.

### Administrador
* Crear, editar y eliminar productos y categorías.
* Gestionar usuarios y asignar roles (con validación para evitar que un administrador borre su propia cuenta).
* Controlar los productos con stock bajo ($\le 10$ unidades) para reponer mercadería a tiempo.

---

## Estructura del proyecto

```text
├── backend/
│   ├── sql/                # Scripts para crear tablas (01_schema.sql) y cargar datos (02_datos.sql)
│   ├── src/
│   │   ├── controllers/    # Lógica de auth, productos, usuarios y pedidos
│   │   ├── middlewares/    # Verificación de tokens JWT y roles
│   │   ├── models/         # Consultas SQL a MySQL
│   │   └── routes/         # Endpoints de la API (/api/...)
│   ├── app.js              # Configuración y arranque de Express
│   └── db.js               # Pool de conexión a MySQL
├── frontend/
│   ├── public/             # Imágenes de productos y logo
│   └── src/
│       ├── components/     # Componentes separados por módulo (admin, auth, carrito, layout, productos, ui, vendedor)
│       ├── context/        # Estado global con React Context
│       ├── pages/          # Pantallas de la aplicación y vista 404
│       └── services/       # Cliente HTTP centralizado (api.js)
└── README.md
```

## Cómo levantarlo en local

### Base de datos (MySQL)
Abrí MySQL Workbench (o el cliente que uses).

* Ejecutá backend/sql/01_schema.sql para crear la base ferreteria_jsj y sus tablas.

* Ejecutá backend/sql/02_datos.sql para cargar los productos y usuarios iniciales.

### Backend
  * Entrá a la carpeta backend e instalá las dependencias:
      cd backend
      npm install
     
  * Creá un archivo .env adentro de backend/ con tus datos de conexión:
      PORT=3000
      DB_HOST=localhost
      DB_USER=root
      DB_PASSWORD=tu_password
      DB_NAME=ferreteria_jsj
      JWT_ACCESS_TOKEN_SECRET=tu_clave_secreta
      JWT_REFRESH_TOKEN_SECRET=tu_clave_refresh
  
  * Iniciá el servidor:
      npm run dev

### Frontend
   * En otra terminal, entrá a frontend e instalá los paquetes:
      cd frontend
      pnpm install

  * Asegurate de tener el archivo frontend/.env con la URL del backend:
      VITE_API_URL=http://localhost:3000/api

  * Levantá el proyecto:
      pnpm run dev

  * Abrí http://localhost:5173 en el navegador.


## Usuarios de prueba

### Administrador:
  * admin@jsj.com
  * admin123
  
### Vendedor:
  * vendedor@jsj.com
  * vendedor123
  
### Cliente:
  * cliente@jsj.com
  * cliente123

## Integrantes:
  * Jonathan Gennari
  * Juan Manuel Cappi
  * Santiago Gomez Pereyra
  
