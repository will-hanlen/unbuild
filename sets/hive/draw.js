// All drawings of the hive
import { rooms } from './rooms.js';
import { latch } from './latch.js';
import { mega } from './mega.js';
import { layer } from './layer.js';
export const views = [...mega, ...rooms, ...layer];
