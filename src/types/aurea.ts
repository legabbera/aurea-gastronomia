export type UserRole = 'owner' | 'cashier' | 'waiter' | 'kitchen';

export type OrderStatus = 'Pendente' | 'Em Preparo' | 'Pronto para Servir' | 'Entregue';

export type PaymentMethod = 'Cartão Crédito' | 'Cartão Débito' | 'Pix' | 'Dinheiro';

export interface StaffUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  roleLabel: string;
  avatarUrl: string;
  initials: string;
}

export interface Dish {
  id: string;
  name: string;
  subtitle: string;
  category: 'Entradas' | 'Principais' | 'Massas & Risotos' | 'Sobremesas' | 'Vinhos & Coquetéis';
  station: 'Grelha & Carnes' | 'Garde Manger' | 'Massas & Molhos' | 'Confeitaria';
  price: number;
  image: string;
  tag?: string;
  isDailySpecial: boolean; // Destaque nos 4 cards do Cardápio do Dia
  available: boolean;
  sensoryDescription: string;
  ingredients: string[];
  allergens: string[];
  prepMethod: string;
  prepMinutes: number;
  pairingSuggestion: string;
}

export interface KitchenOrderItem {
  id: string;
  tableNumber: number;
  guestLabel?: string;
  dishId: string;
  dishName: string;
  station: string;
  unitPrice: number;
  quantity: number;
  notes: string;
  waiterName: string;
  status: OrderStatus;
  createdAt: number; // epoch ms
  prepStartedAt?: number | null;
  readyAt?: number | null;
  targetMinutes: number;
  printedAt?: number | null;
}

export interface TableSession {
  tableNumber: number; // 1..20
  status: 'Livre' | 'Ocupada' | 'Conta Solicitada';
  guestName?: string;
  guestsCount?: number;
  waiterName?: string;
  openedAt?: number;
}

export interface ClosedReceipt {
  id: string;
  tableNumber: number;
  guestName?: string;
  items: KitchenOrderItem[];
  subtotal: number;
  serviceFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  closedAt: number;
  cashierName: string;
}
