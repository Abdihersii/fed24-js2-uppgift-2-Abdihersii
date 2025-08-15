interface ImportMetaEnv {
    readonly VITE_TMDB_API_KEY: string;
    readonly VITE_TMDB_TOKEN: string;
  }
  
  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }