/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_DATABASE_API: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
