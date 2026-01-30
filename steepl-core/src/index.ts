/**
 * @steepl/core
 * 
 * Core types, theme tokens, and utilities for Steepl plugins.
 * All plugins should depend on this package for theme compatibility.
 */

export * from './theme';
export * from './types';

// Core Plugin
export * from './plugin';

// Core Collections
export * from './collections';

// Core Globals
export * from './globals';

// Admin Components
export * from './components/admin';

// Field utilities for Payload blocks
export { sectionControls } from './fields/sectionControls';
export { variableQueries } from './fields/variableQueries';
export { textFieldWithPreview, titleSubtitleWithPreview } from './fields/textFieldWithPreview';
export { collectionField, filtersField, getCollectionQueryFields, limitField, sortFieldField, sortOrderField } from './fields/collectionQueryFields';

// UI Components
export * from './components';

// Utility libraries
export * from './lib';
