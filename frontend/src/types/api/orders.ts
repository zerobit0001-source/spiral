import type { Toman, Paginated } from './common';
export type OrderStatus = 'pending_payment' | 'paid' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
export interface OrderListItem { number: string; status: OrderStatus; final_amount: Toman; created_at: string }
export interface OrderItem { id: number; product_id: number; product_name: string; weight_grams: number; grind_name: string; unit_price: Toman; quantity: number; line_total: Toman }
export interface OrderDetail {
 number: string; status: OrderStatus; recipient_name: string; recipient_phone: string; province: string; city: string;
 address_line: string; postal_code: string; shipping_method_name: string; shipping_cost: Toman;
 products_subtotal: Toman; final_amount: Toman; note: string; paid_at: string | null; created_at: string; items: OrderItem[];
}
export interface CheckoutPayload { address_id: number; shipping_method_id: number; note?: string }
export type OrderListResponse = Paginated<OrderListItem>;
