/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ADMIN_PASSWORD?: string
  readonly VITE_ADMIN_PASSWORD_HASH?: string
  readonly VITE_ANALYTICS_PROVIDER?: 'none' | 'google' | 'plausible' | 'umami' | 'clarity'
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
