import { portrait } from '../shared/layout.js';
import { isPointInteractive } from '../safe-layout.js';

// The five cards and the refresh action work without leaving the feed.
export function createFeed(regions,expand) {
  return {
    layout:()=>portrait(regions,true,true),
    enabled:p=>isPointInteractive(p,regions),
    expand
  };
}
