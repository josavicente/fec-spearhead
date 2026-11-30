import { matchupsA } from './matchupsA';
import { matchupsB } from './matchupsB';

export const matchups: Record<string, Record<string, string[]>> = { ...matchupsA, ...matchupsB };
