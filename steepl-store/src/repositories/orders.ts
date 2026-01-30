import { OrdersRepository } from "@/repositories/interfaces";
import { memoryDb } from "@/repositories/memory/db";
import { Order } from "@/domain/order";

export function createOrdersRepository(): OrdersRepository {
  const db = memoryDb();
  
  return {
    async list() {
      return db.orders;
    },
    
    async getById(id: string) {
      return db.orders.find(x => x.id === id) || null;
    },
    
    async getByMemberId(memberId: string) {
      return db.orders.filter(x => x.memberId === memberId);
    },
    
    async getByOrderNumber(orderNumber: string) {
      return db.orders.find(x => x.orderNumber === orderNumber) || null;
    },
    
    async getByStatus(status: string) {
      return db.orders.filter(x => x.status === status);
    },
    
    async getByEventId(eventId: string) {
      return db.orders.filter(x => x.linkedEventId === eventId);
    },
    
    async updateStatus(id: string, status: string) {
      const order = db.orders.find(x => x.id === id);
      if (!order) return null;
      
      order.status = status as any;
      order.updatedAt = new Date().toISOString();
      
      if (status === 'fulfilled') {
        order.fulfilledAt = new Date().toISOString();
      }
      
      return order;
    },
    
    async create(item: Order) {
      db.orders.push(item);
      return item;
    },
    
    async update(id: string, update: Partial<Order>) {
      const idx = db.orders.findIndex(x => x.id === id);
      if (idx === -1) return null;
      
      db.orders[idx] = {
        ...db.orders[idx],
        ...update,
        updatedAt: new Date().toISOString()
      };
      
      return db.orders[idx];
    },
    
    async delete(id: string) {
      const before = db.orders.length;
      db.orders = db.orders.filter(x => x.id !== id) as any;
      return db.orders.length < before;
    },
  } as OrdersRepository;
}
