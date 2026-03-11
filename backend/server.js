#!/usr/bin/env node
// Backend server entry point (JavaScript)

const express = require('express');

// Simple in-memory data store for testing
const orders = new Map();
const carts = new Map();

const app = express();
app.use(express.json());

console.log('🚀 Backend server running on http://localhost:3000');
console.log('\n📚 Available endpoints:');
console.log('   POST   /api/orders');
console.log('   GET    /api/orders/:orderId');
console.log('   GET    /api/users/:userId/orders');
console.log('   PATCH  /api/orders/:orderId/status');
console.log('   PATCH  /api/orders/:orderId/delivery-address');
console.log('   POST   /api/orders/:orderId/confirm');
console.log('   GET    /api/orders/:orderId/tracking');
console.log('   PATCH  /api/orders/:orderId/location\n');

// === ORDER MANAGEMENT ENDPOINTS ===

// POST /api/orders - Create new order
app.post('/api/orders', (req, res) => {
  try {
    const { userId, cartId } = req.body;
    const orderId = `order-${Date.now()}`;
    const order = {
      id: orderId,
      userId,
      status: 'PENDING',
      items: [],
      delivery: { street: '', number: '', city: '', state: '', zipCode: '', country: 'Bolivia', phone: '' },
      subtotal: 0,
      tax: 0,
      deliveryFee: 8,
      total: 8,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    orders.set(orderId, order);
    carts.delete(userId);
    return res.json(order);
  } catch (error) {
    console.error('Error creating order:', error);
    return res.status(500).json({ error: 'Failed to create order' });
  }
});

// GET /api/orders/:orderId - Get order details
app.get('/api/orders/:orderId', (req, res) => {
  try {
    const { orderId } = req.params;
    const order = orders.get(orderId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    return res.json(order);
  } catch (error) {
    console.error('Error fetching order:', error);
    return res.status(500).json({ error: 'Failed to fetch order' });
  }
});

// GET /api/users/:userId/orders - List user's orders
app.get('/api/users/:userId/orders', (req, res) => {
  try {
    const { userId } = req.params;
    const userOrders = Array.from(orders.values()).filter(o => o.userId === userId);
    return res.json(userOrders);
  } catch (error) {
    console.error('Error fetching user orders:', error);
    return res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// PATCH /api/orders/:orderId/status - Update order status
app.patch('/api/orders/:orderId/status', (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;
    const order = orders.get(orderId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    order.status = status;
    order.updatedAt = Date.now();
    return res.json(order);
  } catch (error) {
    console.error('Error updating order status:', error);
    return res.status(500).json({ error: 'Failed to update order' });
  }
});

// PATCH /api/orders/:orderId/delivery-address - Set delivery address
app.patch('/api/orders/:orderId/delivery-address', (req, res) => {
  try {
    const { orderId } = req.params;
    const { address, phone } = req.body;
    const order = orders.get(orderId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    order.delivery = { ...order.delivery, ...address, phone };
    order.updatedAt = Date.now();
    return res.json(order);
  } catch (error) {
    console.error('Error updating delivery address:', error);
    return res.status(500).json({ error: 'Failed to update delivery address' });
  }
});

// POST /api/orders/:orderId/confirm - Confirm order
app.post('/api/orders/:orderId/confirm', (req, res) => {
  try {
    const { orderId } = req.params;
    const order = orders.get(orderId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    order.status = 'CONFIRMED';
    order.updatedAt = Date.now();
    return res.json(order);
  } catch (error) {
    console.error('Error confirming order:', error);
    return res.status(500).json({ error: 'Failed to confirm order' });
  }
});

// === DELIVERY TRACKING ENDPOINTS ===

// GET /api/orders/:orderId/tracking - Get tracking status
app.get('/api/orders/:orderId/tracking', (req, res) => {
  try {
    const { orderId } = req.params;
    const order = orders.get(orderId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    const status = {
      orderId: order.id,
      status: order.status,
      currentLocation: order.delivery.currentDeliveryLocation,
      estimatedDistance: order.delivery.distanceRemaining || 0,
      estimatedTime: order.delivery.timeRemaining || 0,
      updatedAt: order.updatedAt
    };
    return res.json(status);
  } catch (error) {
    console.error('Error fetching tracking status:', error);
    return res.status(500).json({ error: 'Failed to fetch tracking status' });
  }
});

// PATCH /api/orders/:orderId/location - Update delivery location
app.patch('/api/orders/:orderId/location', (req, res) => {
  try {
    const { orderId } = req.params;
    const { coordinates } = req.body;
    const order = orders.get(orderId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    order.delivery.currentDeliveryLocation = coordinates;
    order.updatedAt = Date.now();
    return res.json({ success: true });
  } catch (error) {
    console.error('Error updating location:', error);
    return res.status(500).json({ error: 'Failed to update location' });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  return res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server ready to accept requests\n`);
});

