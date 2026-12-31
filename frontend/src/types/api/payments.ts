import type { Toman } from './common';
export interface PaymentStartPayload { order_number: string }
export interface PaymentStartResult { payment_id: number; order_number: string; amount: Toman; authority: string; payment_url: string }
export type PaymentStatus = 'initiated' | 'pending' | 'success' | 'failed';
export interface Payment { id: number; order_number: string; amount: Toman; status: PaymentStatus; ref_id: number | null; created_at: string }
export interface PaymentListParams { order_number?: string }
