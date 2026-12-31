export type ApiErrorDetails = Record<string, string[] | string> | string[] | null;
export interface ApiErrorResponse { error: { code: string; message: string; details: ApiErrorDetails } }
