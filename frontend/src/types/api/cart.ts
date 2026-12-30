import type { Toman } from './common';
export type CartIssue = 'product_unavailable' | 'weight_unavailable' | 'grind_unavailable' | 'grind_required' | 'out_of_stock';
export interface CartItem {
 id: number; product: { id: number; name: string; slug: string; image: string | null };
 weight: { id: number; grams: number }; grind: { id: number; name: string } | null;
 quantity: number; unit_price: Toman; line_total: Toman; is_available: boolean; issue: CartIssue | null;
}
export interface Cart { items: CartItem[]; total_quantity: number; subtotal: Toman; has_issues: boolean }
export interface AddCartItemPayload { product_id: number; weight_id: number; grind_id?: number; quantity?: number }
export interface UpdateCartItemPayload { quantity: number }
