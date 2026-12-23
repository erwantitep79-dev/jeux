/// <reference lib="webworker" />
/** Point d'entrée du worker : reçoit les demandes de l'interface et y répond dans l'ordre. */
import { typo } from '@/engine/core/text';
import { dispatch, type Channel } from './api';
import { Session, type SaveStatus } from './session';

export interface Request {
  id: number;
  channel: Channel;
  name: string;
  args: unknown;
}
export type Reply = { id: number; ok: true; value: unknown; version: number } | { id: number; ok: false; error: string; version: number } | { id: 0; save: SaveStatus };

/** Les refus du moteur sont des phrases destinées au joueur ; tout le reste est une anomalie à signaler. */
function explain(err: unknown): string {
  if (err instanceof Error && err.constructor === Error) return typo(err.message);
  console.error(err);
  return 'Une erreur inattendue est survenue. Votre partie est intacte, vous pouvez réessayer.';
}

const send = (r: Reply): void => (self as unknown as DedicatedWorkerGlobalScope).postMessage(r);
const session = new Session((save) => send({ id: 0, save }));

/** File d'attente : une commande lente (création d'un monde) ne se fait jamais doubler. */
let queue: Promise<void> = Promise.resolve();

self.addEventListener('message', (e: MessageEvent<Request>) => {
  const { id, channel, name, args } = e.data;
  queue = queue.then(async () => {
    try {
      const value = await dispatch(session, channel, name, args);
      send({ id, ok: true, value, version: session.version });
    } catch (err) {
      send({ id, ok: false, error: explain(err), version: session.version });
    }
  });
});
