# Verde Sason0

Proyecto monorepo con **Angular** (frontend) y **Express** (backend) en TypeScript.

## 📁 Estructura del Proyecto

```
verde-sason0/
├── src/
│   ├── backend/          # Servidor Express (Node.js)
│   │   └── server.ts     # API REST
│   └── frontend/         # Aplicación Angular
│       ├── app/          # Componentes y servicios
│       ├── main.ts       # Bootstrap de Angular
│       ├── index.html    # HTML principal
│       └── styles.css    # Estilos globales
├── public/               # Assets estáticos
├── dist/                 # Build outputs
├── angular.json          # Configuración Angular
├── tsconfig.json         # TypeScript config base
├── tsconfig.app.json     # TypeScript para frontend
├── tsconfig.backend.json # TypeScript para backend
└── package.json          # Dependencias y scripts
```

## 🚀 Inicio Rápido

### Instalar dependencias
```bash
npm install
```

### Ejecutar en desarrollo

**Opción 1: Frontend y Backend por separado (recomendado)**
```bash
# Terminal 1 - Backend (puerto 3000)
npm run start:backend

# Terminal 2 - Frontend (puerto 4200)
npm start
```

**Opción 2: Solo Frontend**
```bash
npm start
```

Abre tu navegador en:
- Frontend: http://localhost:4200
- Backend API: http://localhost:3000

## 📋 Scripts Disponibles

### Frontend (Angular)
- `npm start` - Servidor de desarrollo
- `npm run build` - Compilar para producción
- `npm test` - Ejecutar tests
- `npm run watch` - Build en modo watch

### Backend (Express)
- `npm run start:backend` - Iniciar servidor backend
- `npm run build:backend` - Compilar TypeScript del backend
- `npm run dev:backend` - Desarrollo con auto-reload (nodemon)

## 🔧 Desarrollo

### Frontend (Angular)

#### Generar componentes
```bash
ng generate component nombre-componente
ng generate service nombre-servicio
ng generate module nombre-modulo
```

#### Estructura proyectada
```
frontend/app/
├── components/    # Componentes reutilizables
├── services/      # Servicios e inyección
├── models/        # Interfaces y tipos
├── guards/        # Route guards
└── interceptors/  # HTTP interceptors
```

### Backend (Express)

#### Estructura proyectada
```
backend/
├── controllers/   # Lógica de controladores
├── routes/        # Definición de rutas
├── models/        # Modelos de datos
├── middleware/    # Middleware personalizado
├── services/      # Lógica de negocio
├── utils/         # Utilidades
└── server.ts      # Punto de entrada
```

#### Endpoints disponibles
- `GET /` - Info del API
- `GET /api/health` - Health check
- `GET /api/users` - Lista de usuarios
- `POST /api/users` - Crear usuario

## 🌐 CORS

El backend está configurado para aceptar peticiones desde `http://localhost:4200`. Para producción, actualiza en `src/backend/server.ts`:

```typescript
app.use(cors({
  origin: 'https://tu-dominio.com',
  credentials: true
}));
```

## 🏗️ Build para Producción

### Frontend
```bash
npm run build
# Output en: dist/verde-sason0/
```

### Backend
```bash
npm run build:backend
# Output en: dist/backend/
```

### Ejecutar backend compilado
```bash
node dist/backend/server.js
```

## 🧪 Testing

### Frontend (Vitest)
```bash
npm test
```

### Backend
Para añadir tests al backend, instala Jest:
```bash
npm install -D jest @types/jest ts-jest
```

## 📦 Dependencias Principales

### Frontend
- Angular 21.2.0
- RxJS 7.8.0
- TypeScript 5.9.2

### Backend
- Express 4.x
- CORS
- TypeScript 5.9.2

### Dev Tools
- Angular CLI 21.2.1
- ts-node
- nodemon

