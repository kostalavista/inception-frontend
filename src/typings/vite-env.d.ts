/// <reference types="vite/client" />
/// <reference types="vite-plugin-svgr/client" />

interface ImportMetaEnv {
  readonly VITE_GA_TAG_ID: string;
  readonly VITE_ENV: string;
  readonly VITE_VERSION: string;
  readonly VITE_NAME: string;
  readonly VITE_ALLOW_SEARCH_ENGINES: string;
  readonly VITE_SENTRY_DSN: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
