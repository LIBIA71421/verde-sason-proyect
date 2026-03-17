import { Pedido } from '../../domain/entities/pedido.entity';

export class ProcesarPedidoUseCase {
  
  /**
   * Valida si el pedido cumple con las reglas de negocio antes de guardarlo.
   * RN-Checkout-01: Control de Horario (08:00 a 22:00) [cite: 73]
   * RN-Checkout-02: Radio de Entrega (Máximo 10km) 
   */
  validarPedido(pedido: Pedido): { esValido: boolean; mensaje?: string } {
    
    // 1. Validar Horario de Atención (RN-Checkout-01) [cite: 73]
    const ahora = new Date();
    const horaActual = ahora.getHours();

    if (horaActual < 8 || horaActual >= 22) {
      return { 
        esValido: false, 
        mensaje: 'La cocina está cerrada. Nuestro horario de atención es de 08:00 a 22:00.' 
      };
    }

    // 2. Placeholder para RN-Checkout-02 (Distancia con Google Maps) 
    // Aquí es donde usarás pedido.ubicacion en el futuro.

    return { esValido: true };
  }
}