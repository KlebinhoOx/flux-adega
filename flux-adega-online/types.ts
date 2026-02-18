
export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  CHAT = 'CHAT',
  ADEGA = 'ADEGA',
  IMAGINE = 'IMAGINE',
}

export type UserRole = 'admin' | 'user' | null;

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  isError?: boolean;
}

export interface GeneratedImage {
  id: string;
  prompt: string;
  base64: string;
  timestamp: number;
}

export interface MetricData {
  name: string;
  value: number;
  flow: number;
}

export type OrderStatus = 'pendente' | 'preparando' | 'saiu-entrega' | 'entregue' | 'cancelado';

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  paymentMethod: string;
  status: OrderStatus;
  timestamp: number;
  userName: string;
}
