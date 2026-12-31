export type Toman = number;
export interface Paginated<T> { count: number; next: string | null; previous: string | null; results: T[] }
export interface ApiErrorEnvelope {
  error: { code: string; message: string; details: Record<string, string[] | string> | string[] | null };
}
