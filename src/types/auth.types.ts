/**
 * Auth Domain Types
 *
 * These interfaces mirror the JSON structures returned by a standard
 * Spring Boot + Spring Security + JWT backend.
 */

// ── Inbound: what the React forms collect ────────────────────────────────────

/** Payload sent to POST /api/auth/login */
export interface LoginRequest {
  readonly email:    string;
  readonly password: string;
}

/**
 * Payload sent to POST /api/auth/signup
 *
 * Mirrors the Spring Boot SignupRequest record exactly:
 *   public record SignupRequest(
 *     @NotBlank @Email               String email,
 *     @NotBlank @Size(min=6)         String password,
 *     @NotBlank                      String username,
 *     @NotBlank @Size(min=10,max=10) String phoneNumber
 *   ) {}
 */
export interface SignupRequest {
  readonly email:       string;
  readonly password:    string;
  readonly username:    string;
  readonly phoneNumber: string;
}

/** Payload sent to POST /api/auth/refresh */
export interface RefreshTokenRequest {
  readonly refreshToken: string;
}

// ── Outbound: what the Spring Boot server returns ────────────────────────────

/**
 * User entity returned by the backend.
 * Maps to Spring Security's UserDetails / a UserDto.
 */
export interface User {
  readonly userId:        string;
  readonly email:         string;
  readonly username:      string;
  readonly name:          string;
  readonly phoneNumber:   number;
  readonly avatarUrl:     string;
  /** e.g. ["ROLE_USER", "ROLE_ADMIN"] — matches Spring's GrantedAuthority */
  readonly roles:         readonly string[];
  readonly emailVerified: boolean;
  readonly createdAt:     string;  // ISO-8601
  readonly updatedAt:     string;  // ISO-8601
}

/** Payload sent to PUT /api/users/me — all fields optional */
export interface UpdateUserRequest {
  readonly username?:    string;
  readonly name?:        string;
  readonly phoneNumber?: number;
  readonly avatarUrl?:   string;
}

/**
 * Full response from POST /api/auth/login and POST /api/auth/refresh.
 * Flat structure — user fields are at the top level alongside tokens.
 */
export interface AuthResponse {
  readonly accessToken:  string;
  readonly refreshToken: string;
  readonly tokenType:    string;
  readonly expiresIn:    number;
  readonly userId:       string;
  readonly email:        string;
  readonly roles:        readonly string[];
}

/**
 * Response from POST /api/auth/signup.
 * Adjust to match your actual Spring Boot response body.
 */
export interface SignupResponse {
  readonly message: string;
}

// ── Redux Auth State ──────────────────────────────────────────────────────────

export interface AuthState {
  user:            User | null;
  accessToken:     string | null;
  refreshToken:    string | null;
  isAuthenticated: boolean;
  isLoading:       boolean;
  error:           string | null;
}
