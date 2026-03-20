/**
 * Auth Domain Types
 *
 * These interfaces are intentionally designed to mirror the JSON structures
 * returned by a standard Spring Boot + Spring Security + JWT backend.
 *
 * Example Spring Boot response class equivalent:
 *   public record AuthResponse(String accessToken, String refreshToken, UserDto user) {}
 *   public record UserDto(Long id, String email, String firstName, String lastName, List<String> roles) {}
 */

// ── Inbound: what the React form collects ────────────────────────────────────

/** Payload sent to POST /api/auth/login */
export interface LoginRequest {
  readonly email:    string;
  readonly password: string;
}

/** Payload sent to POST /api/auth/refresh */
export interface RefreshTokenRequest {
  readonly refreshToken: string;
}

// ── Outbound: what the Spring Boot server returns ────────────────────────────

/**
 * User entity returned by the backend.
 * Maps to Spring Security's UserDetails / a UserDto in the response body.
 */
export interface User {
  readonly id:        number;
  readonly email:     string;
  readonly firstName: string;
  readonly lastName:  string;
  /** e.g. ["ROLE_USER", "ROLE_ADMIN"] — matches Spring's GrantedAuthority */
  readonly roles:     readonly string[];
  readonly createdAt: string; // ISO-8601
}

/**
 * Full response from POST /api/auth/login and POST /api/auth/refresh.
 *
 * Spring Boot example:
 *   {
 *     "accessToken":  "eyJhbGci...",
 *     "refreshToken": "dGhpcyBp...",
 *     "tokenType":    "Bearer",
 *     "expiresIn":    3600,
 *     "user":         { ... }
 *   }
 */
export interface AuthResponse {
  readonly accessToken:  string;
  readonly refreshToken: string;
  readonly tokenType:    'Bearer';
  /** Seconds until the access token expires */
  readonly expiresIn:    number;
  readonly user:         User;
}

// ── Redux Auth State ──────────────────────────────────────────────────────────

/** Shape of the auth slice in the Redux store */
export interface AuthState {
  user:            User | null;
  accessToken:     string | null;
  refreshToken:    string | null;
  isAuthenticated: boolean;
  isLoading:       boolean;
  error:           string | null;
}
