#!/usr/bin/env ts-node
/**
 * Abandoned Cart Recovery Script
 * Run this periodically (e.g., via cron) to send reminder emails for pending orders
 * 
 * Usage: ts-node scripts/abandoned-cart.ts
 */

import { readJSON } from '../lib/jsonstore';
import { sendAbandonedCartReminder } from '../lib/email';

interface Order {
  id: string;
  email: string;
  status: string;
  items: any[];
  totalCents: number;
  createdAt: string;
}

async function findAbandonedOrders() {
  try {
    const orders = await readJSON('orders.json') as Order[];
    const now = Date.now();
    const oneHourAgo = now - (60 * 60 * 1000);

    const abandoned = orders.filter(order => {
      if (order.status !== 'PENDING') return false;
      const orderTime = new Date(order.createdAt).getTime();
      return orderTime < oneHourAgo;
    });

    console.log(`Found ${abandoned.length} abandoned cart(s)`);

    for (const order of abandoned) {
      console.log(`Sending reminder to ${order.email} for order ${order.id}`);
      await sendAbandonedCartReminder(order.email, order.items, order.totalCents);
    }

    console.log('Abandoned cart recovery completed');
  } catch (error) {
    console.error('Failed to process abandoned carts', error);
  }
}

// Run the script
findAbandonedOrders();
