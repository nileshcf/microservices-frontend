/**
 * Generic API types — shared across all feature modules.
 *
 * These mirror the standard Spring Boot error response body produced by
 * `@ControllerAdvice` / `ResponseEntityExceptionHandler`.
 */

/**
 * Generic success envelope when Spring Boot wraps responses.
 * Usage: ApiResponse<User>, ApiResponse<PagedResult<Order>>
 */
export interface ApiResponse<T> {
  readonly data:      T;
  readonly message:   string;
  readonly timestamp: string; // ISO-8601
  readonly status:    number;
}

/**
 * Matches the default Spring Boot error JSON:
 * {
 *   "timestamp": "2024-01-01T12:00:00.000+00:00",
 *   "status":    401,
 *   "error":     "Unauthorized",
 *   "message":   "Bad credentials",
 *   "path":      "/api/auth/login"
 * }
 */
export interface ApiError {
  readonly timestamp: string;
  readonly status:    number;
  readonly error:     string;
  readonly message:   string;
  readonly path:      string;
}

/** Serialisable error stored in Redux state (Axios errors are non-serialisable) */
export interface SerializedApiError {
  readonly status:  number;
  readonly message: string;
}
