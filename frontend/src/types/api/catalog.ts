import type { Toman, Paginated } from './common';
export interface CategoryBrief { id: number; name: string; slug: string }
export interface Category extends CategoryBrief { description: string; image: string | null }
export interface ProductListItem {
 id: number; name: string; slug: string; category: CategoryBrief; short_description: string;
 primary_image: string | null; min_price: Toman | null; in_stock: boolean;
}
export interface ProductImage { id: number; image: string; alt_text: string; sort_order: number }
export interface ProductAttribute { name: string; slug: string; value: string }
export interface ProductGrind { id: number; name: string }
export interface ProductWeight { id: number; grams: number; price: Toman; is_available: boolean }
export interface ProductDetail extends ProductListItem {
 description: string; story: string; images: ProductImage[]; attributes: ProductAttribute[];
 grinds: ProductGrind[]; weights: ProductWeight[]; price_per_kg: Toman; created_at: string;
}
export interface ProductListParams { page?: number; category?: string; search?: string; ordering?: 'newest' | 'oldest' | 'name' | '-name' }
export type ProductListResponse = Paginated<ProductListItem>;
