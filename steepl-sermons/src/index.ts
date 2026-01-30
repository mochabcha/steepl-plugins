import type { Config } from 'payload';
import Sermons from './collections/Sermons';
import SermonSeries from './collections/SermonSeries';
import SermonNotes from './collections/SermonNotes';
import Notes from './collections/Notes';

export interface SteeplSermonsOptions {
  enabled?: boolean;
}

export const sermonsPlugin = (options: SteeplSermonsOptions = {}) => 
  (incomingConfig: Config): Config => {
    const { enabled = true } = options;
    if (!enabled) return incomingConfig;

    const config = { ...incomingConfig };
    config.collections = [...(config.collections || []), Sermons, SermonSeries, SermonNotes, Notes];
    return config;
  };

export { Sermons, SermonSeries, SermonNotes, Notes };

export const manifest = {
  id: 'steepl-sermons',
  name: 'Steepl Sermons',
  version: '0.1.0',
  description: 'Sermon management with series and notes for Steepl CMS',
  dependencies: ['steepl-membership'],
  collections: ['sermons', 'sermon-series', 'sermon-notes', 'notes'],
  blocks: ['latest-sermon', 'sermon-series-list', 'sermon-notes-block'],
};
