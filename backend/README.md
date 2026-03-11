# Backend (Hexagonal Architecture)

Backend dividido completamente del frontend con lógica centralizada en Firebase Realtime Database.

## Estructura

### Core
- `config/firebase.ts` - Configuración Firebase Admin SDK desde variables de entorno

### Domain (Lógica de Negocio)
- `repositories/order.repository.ts` - Gestión de pedidos
- `repositories/cart.repository.ts` - Gestión del carrito

### Application (Servicios)
- `services/order-management.service.ts` - Lógica de negocio de pedidos
- `services/delivery-tracking.service.ts` - Seguimiento de entregas en tiempo real

### Infrastructure (Adaptadores)
- `persistence/firebase-rtdb.adapter.ts` - Adaptador para Firebase Realtime Database

### Presentation
Controladores y rutas (próximos pasos)

## Variables de Entorno Requeridas

```env
FIREBASE_PROJECT_ID=verde-sason
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-fbsvc@verde-sason.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n
FIREBASE_DATABASE_URL=https://verde-sason-default-rtdb.firebaseio.com
```

Usa `.env.example` como plantilla.

## Uso

```typescript
import { initializeBackend, getOrderManagementService } from './src/backend';

// En tu aplicación (servidor)
await initializeBackend();

const orderService = getOrderManagementService();
const order = await orderService.getOrder('order-123');
```

## Separación Frontend/Backend

- **Frontend** (`src/frontend`): Angular, componentes UI, consume APIs HTTP
- **Backend** (`src/backend`): Lógica pura, repositorios, servicios de negocio, acceso a Firebase Admin
- **Comunicación**: Frontend llama a endpoints HTTP que usan Backend

## Nota Importante

Frontend sólo consume desde aquí mediante APIs HTTP, **nunca importa directamente** del backend.
