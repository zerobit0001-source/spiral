export interface ApiErrorBody {
  error?: {
    code?: string;
    message?: string;
    details?: Record<string, string[]> | string[] | null;
  };
}

export class ApiError extends Error {
  status: number;
  code: string;
  details: ApiErrorBody["error"] extends infer T
    ? T extends { details?: infer D }
      ? D
      : never
    : never;

  constructor(
    status: number,
    message: string,
    code: string,
    details: ApiError["details"] = null,
  ) {
    super(message);

    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}
