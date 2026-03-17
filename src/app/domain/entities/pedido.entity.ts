export interface ItemPedido {
  id_producto: string;
  cantidad: number;
  precio_unitario: number;
}

export interface Pedido {
  id_pedido?: string;      // Generado por Firebase
  id_usuario: string;      // Referencia al usuario
  items: ItemPedido[];     // Lista de productos
  total: number;           // Monto final
  estado: 'recibido' | 'en_preparacion' | 'en_camino' | 'entregado';
  tipo_entrega: 'inmediata' | 'programada';
  ubicacion: {             // Coordenadas GeoPoint
    lat: number;
    lng: number;
  };
  timestamp: Date;         // Fecha de creación
}