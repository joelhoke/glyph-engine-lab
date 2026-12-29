import type * as Studio from '../../../public/assets/gallery/gradient-studio/runtime/types/engine/index';

type Runtime = Pick<typeof Studio, 'createRenderer' | 'createHandoff'>;
let pending: Promise<Runtime> | undefined;
export function runtime(): Promise<Runtime> {
  const url = '/assets/gallery/gradient-studio/gradient-engine.js?v=fa83d1069ffb';
  return (pending ??= import(/* webpackIgnore: true */ url).catch(error => {
    pending = undefined;
    throw error;
  }));
}
