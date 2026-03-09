/**
 * Backend Server Entry Point
 * Servidor Express para la aplicación Verde Sason0
 */

import express, { Request, Response } from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env['PORT'] || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS - Para permitir peticiones desde Angular
app.use(cors({
  origin: 'http://localhost:4200',
  credentials: true
}));

// Rutas de ejemplo
app.get('/', (req: Request, res: Response) => {
  res.json({
    message: 'Backend API funcionando',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'OK',
    message: 'Backend is healthy',
    uptime: process.uptime()
  });
});

app.get('/api/users', (req: Request, res: Response) => {
  // Ejemplo de respuesta con datos
  res.json([
    { id: 1, name: 'Usuario 1', email: 'user1@example.com' },
    { id: 2, name: 'Usuario 2', email: 'user2@example.com' }
  ]);
});

app.post('/api/users', (req: Request, res: Response) => {
  const newUser = req.body;
  res.status(201).json({
    message: 'Usuario creado',
    user: { id: 3, ...newUser }
  });
});

// Manejo de rutas no encontradas
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`👤 Users endpoint: http://localhost:${PORT}/api/users`);
});

export default app;





