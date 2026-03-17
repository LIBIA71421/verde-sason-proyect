import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProcesarPedidoUseCase } from '../../../application/use-cases/procesar-pedido.use-case';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent {
  // Datos del formulario vinculados al HTML
  nombreCliente: string = '';
  direccion: string = '';
  metodoPago: string = 'Efectivo';

  mensajeError: string = '';

  // Inyectamos el Caso de Uso para seguir la Arquitectura Hexagonal [cite: 39]
  constructor(private procesarPedidoUC: ProcesarPedidoUseCase) {}

  confirmarCompra() {
    // Limpiamos errores previos
    this.mensajeError = '';

    // Llamamos a la lógica de validación del Caso de Uso [cite: 54]
    const resultado = this.procesarPedidoUC.validarPedido({
      id_usuario: 'user-123',
      items: [], // Aquí irían los productos del carrito [cite: 70]
      total: 0,
      estado: 'recibido',
      tipo_entrega: 'inmediata',
      ubicacion: { lat: 0, lng: 0 },
      timestamp: new Date()
    });

    if (!resultado.esValido) {
      // Mostramos el error amigable (ej: "Cocina cerrada") [cite: 65, 78]
      this.mensajeError = resultado.mensaje || 'Error desconocido';
    } else {
      // Si todo sale bien, mostramos éxito [cite: 61]
      alert('¡Pedido procesado con éxito!');
    }
  }
}