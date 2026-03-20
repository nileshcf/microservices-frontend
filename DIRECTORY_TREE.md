# React Auth Application — Directory Tree

```
react-auth-app/
├── index.html                           # HTML shell; loads Google Fonts
├── vite.config.ts                       # Vite config: @-alias + /api proxy
├── tsconfig.json                        # Strict TS config with path aliases
├── tsconfig.node.json                   # TS config for vite.config.ts itself
├── tailwind.config.ts                   # Custom palette, fonts, keyframes
├── postcss.config.js                    # Autoprefixer + Tailwind
├── package.json                         # All dependencies
├── .env.example                         # Env vars template (copy → .env)
└── src/
    ├── main.tsx                         # App entry point — ReactDOM.createRoot
    ├── App.tsx                          # Root component — mounts AppRouter
    ├── index.css                        # Tailwind directives + global base styles
    │
    ├── assets/                          # Static assets (SVGs, images, fonts)
    │   └── logo.svg
    │
    ├── config/                          # Environment & app-wide constants
    │   ├── env.ts                       # Typed env var access (import.meta.env)
    │   └── constants.ts                 # ROUTES, API_ENDPOINTS constants
    │
    ├── lib/                             # Infrastructure / plumbing
    │   ├── axios/
    │   │   └── axiosInstance.ts         # Intercepted Axios: Bearer JWT injection
    │   │                                #   + silent 401 token-refresh logic
    │   └── redux/
    │       └── store.ts                 # Redux store + redux-persist config
    │
    ├── providers/                       # Global React context providers
    │   └── AppProviders.tsx             # Composes: Redux → PersistGate → BrowserRouter
    │
    ├── routes/                          # Top-level route definitions
    │   ├── AppRouter.tsx                # <Routes> root with lazy-loaded features
    │   └── ProtectedRoute.tsx           # Guard: redirects unauthenticated users
    │
    ├── types/                           # Global / shared TypeScript interfaces
    │   ├── auth.types.ts                # User, LoginRequest, AuthResponse (JWT)
    │   └── api.types.ts                 # ApiError, ApiResponse<T>, SerializedApiError
    │
    ├── components/                      # Shared, generic, reusable UI primitives
    │   ├── ui/
    │   │   ├── Button.tsx               # Variants: primary | secondary | ghost | danger
    │   │   ├── Input.tsx                # Forwarded-ref input + password toggle
    │   │   └── Spinner.tsx              # Accessible SVG spinner
    │   └── layout/
    │       └── AuthLayout.tsx           # Semantic wrapper for auth pages
    │
    └── features/                        # ── DOMAIN MODULES (microservice-style) ──
        └── auth/                        # Authentication feature module
            ├── index.ts                 # Public barrel — only export what's needed
            ├── api/
            │   └── authApi.ts           # RTK Query: login, refreshToken, logout
            ├── components/
            │   ├── LoginForm.tsx        # React Hook Form + loginThunk dispatch
            │   └── AuthErrorBanner.tsx  # Dismissible server-error banner
            ├── routes/
            │   ├── AuthRoutes.tsx       # Sub-router: /auth/login, /auth/register…
            │   └── LoginPage.tsx        # Full login screen (split-panel dark UI)
            └── store/
                ├── authSlice.ts         # loginThunk, logoutThunk, clearError
                └── authSelectors.ts     # Memoised selectors + selectHasRole(role)
```

## Architecture Decisions

| Concern | Choice | Rationale |
|---|---|---|
| Build Tool | Vite | 10× faster HMR than CRA; native ESM |
| Language | TypeScript (strict) | Familiar to Java devs; compile-time safety |
| State | Redux Toolkit + RTK Query | Predictable; DevTools; codegen-friendly |
| HTTP | Axios + interceptors | Automatic `Authorization: Bearer` injection |
| Routing | React Router v6 | Nested routes mirror Spring MVC paths |
| Forms | React Hook Form | Uncontrolled perf; Zod-ready validation |
| Styling | Tailwind CSS | Utility-first; no runtime overhead |
| Token storage | `localStorage` via constants | Swap to `httpOnly` cookie in production |

## Adding a New Feature (e.g., Dashboard)

```
src/features/
└── dashboard/
    ├── index.ts
    ├── api/         # dashboardApi.ts  (RTK Query)
    ├── components/  # DashboardPage.tsx, widgets…
    ├── routes/      # DashboardRoutes.tsx  → /dashboard/*
    └── store/       # dashboardSlice.ts
```

Register in `src/routes/AppRouter.tsx` — zero changes elsewhere.
