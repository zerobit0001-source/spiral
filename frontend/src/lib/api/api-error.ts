export type ApiErrorDetails =
  | Record<string, string[] | string>
  | string[]
  | null;
export interface ApiErrorBody {
  error?: { code?: string; message?: string; details?: ApiErrorDetails };
}
export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details: ApiErrorDetails;
  readonly retryAfter: string | null;
  constructor(
    status: number,
    message: string,
    code: string,
    details: ApiErrorDetails = null,
    retryAfter: string | null = null,
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
    this.retryAfter = retryAfter;
  }
}
