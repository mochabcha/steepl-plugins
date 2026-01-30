declare module '@payloadcms/ui' {
  export function useConfig(): {
    config: {
      routes?: {
        admin?: string;
      };
    };
  };
}
