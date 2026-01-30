import type { Config } from 'payload';
import Forms from './collections/Forms';
import FormEntries from './collections/FormEntries';

export interface SteeplFormsOptions {
  enabled?: boolean;
}

export const formsPlugin = (options: SteeplFormsOptions = {}) => 
  (incomingConfig: Config): Config => {
    const { enabled = true } = options;
    if (!enabled) return incomingConfig;

    const config = { ...incomingConfig };
    config.collections = [...(config.collections || []), Forms, FormEntries];
    return config;
  };

export { Forms, FormEntries };

export const manifest = {
  id: 'steepl-forms',
  name: 'Steepl Forms',
  version: '0.1.0',
  description: 'Form builder with submissions for Steepl CMS',
  dependencies: ['steepl-membership', 'steepl-emails'],
  collections: ['forms', 'form-entries'],
  blocks: ['contact-form', 'newsletter-signup'],
};
