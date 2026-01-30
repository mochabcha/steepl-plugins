/**
 * Type declaration for @payload-config
 * This module is provided by the host Payload application at runtime.
 */
declare module '@payload-config' {
  import type { Config } from 'payload';
  const config: Config;
  export default config;
}
