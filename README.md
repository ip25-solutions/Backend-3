# ShipNow API

API REST inicial para una plataforma de logística, desarrollada con Node.js,
Express, MongoDB y Mongoose. La aplicación organiza Usuarios y Productos con
una arquitectura Controller-Service-Repository.

## Requisitos

- Node.js 20.19 o superior.
- MongoDB disponible localmente o mediante un servicio remoto.

## Configuración local

1. Instalar las dependencias:

   ```bash
   npm install
   ```

2. Copiar `.env.example` como `.env` y completar sus variables:

   ```env
   PORT=8080
   MONGODB_URI=mongodb://127.0.0.1:27017/shipnow
   JWT_SECRET=una_clave_local
   SHIPPING_API_KEY=una_clave_local
   NODE_ENV=development
   ```

3. Iniciar la API:

   ```bash
   npm start
   ```

4. Comprobar el servidor en `http://localhost:8080`.

La aplicación valida la configuración antes de conectarse a MongoDB. Si falta
una variable obligatoria o el puerto no es válido, el servidor no inicia y
muestra un error descriptivo.

## Endpoints

### Productos

| Método | Ruta | Descripción |
| --- | --- | --- |
| `GET` | `/api/products` | Lista productos activos con stock. |
| `GET` | `/api/products?incluirSinStock=true` | Lista todos los productos activos. |
| `GET` | `/api/products/:id` | Obtiene un producto activo. |
| `POST` | `/api/products` | Crea un producto. |
| `PATCH` | `/api/products/:id` | Actualiza campos permitidos. |
| `DELETE` | `/api/products/:id` | Desactiva un producto. |

Ejemplo de creación:

```json
{
  "nombre": "Caja reforzada",
  "descripcion": "Embalaje para envíos frágiles",
  "precio": 125.5,
  "stock": 8
}
```

### Usuarios

| Método | Ruta | Descripción |
| --- | --- | --- |
| `GET` | `/api/users` | Lista usuarios activos. |
| `GET` | `/api/users/:id` | Obtiene un usuario activo. |
| `POST` | `/api/users` | Crea un usuario. |
| `PATCH` | `/api/users/:id` | Actualiza campos permitidos. |
| `DELETE` | `/api/users/:id` | Desactiva un usuario. |

Ejemplo de creación:

```json
{
  "nombre": "Ada Lovelace",
  "correo": "ada@example.com",
  "rol": "user"
}
```

Los roles admitidos son `admin` y `user`. Si no se informa un rol, se utiliza
`user`.

## Separación de responsabilidades

- **Controller:** recibe la solicitud y la respuesta, interpreta parámetros HTTP,
  llama al Service y construye la respuesta con su código de estado.
- **Service:** valida datos y aplica reglas de negocio. Por ejemplo, determina
  el estado de un producto según su stock y evita correos duplicados.
- **Repository:** concentra el acceso a Mongoose. Todas sus consultas aplican
  filtros de registros activos, proyecciones de campos públicos y un orden
  estable; no decide reglas del negocio.
- **Model:** define exclusivamente los esquemas e índices de MongoDB.

Este flujo evita que los controladores conozcan la persistencia y permite
cambiar reglas del negocio sin modificar las consultas a la base de datos.
