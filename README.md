# Plataforma de Pedidos Online "Verde Sazón"
Sistema de información web y móvil (PWA) diseñado para transformar la alimentación saludable de profesionales con agendas exigentes.

## Descripción
Verde Sazón es una solución integral para la gestión de pedidos y planes de suscripción de gastronomía saludable y gourmet. El sistema centraliza la logística entre clientes, cocina y repartidores, optimizando la personalización de menús inteligentes y la administración operativa del restaurante.

## Tecnologías
Stack tecnológico seleccionado para garantizar una experiencia de aplicación de una sola página (SPA) y rendimiento móvil:
* Frontend:  (Enfoque SPA y PWA).
* Backend / Real-time:  (WebSockets para actualización de estados en tiempo real).
* Base de Datos: (Persistencia de datos y suscripciones).
* Arquitectura: (Ports & Adapters).

## Equipo (Verde Sazón)
* Alejandro Daza - Scrum Master.
* Alvaro Torrico - Product Owner.
* Libia Roman - Equipo de Desarrollo.
* Adriana Cañaviri - Responsable de Calidad.

## Configuraciones
* Entorno: Configurar Node.js y Angular CLI para el desarrollo del frontend.

* Firebase: Vincular el proyecto con una instancia de Firebase (Capa gratuita) para la persistencia y autenticación.

* Roles: El sistema debe inicializarse con los 4 roles definidos: Cliente, Administrador, Cocina y Delivery.

## Historias de Usuario (HU)
Como [rol: Cliente | Admin | Cocina | Delivery]
Quiero [funcionalidad específica]
Para [beneficio o valor de negocio]

## Criterios de Aceptación
Deben incluir validaciones de flujo (ej. el pedido solo pasa a delivery si cocina marcó "Listo para despacho").
Deben asegurar la sincronización en tiempo real entre los módulos involucrados.

## Estimación
Se medirá según el Plan de Sprints (Sprints de 1 a 2 semanas de duración).