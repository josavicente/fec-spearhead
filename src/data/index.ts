import { carrionRetainers } from './carrionRetainers';
import { skaven } from './skaven';
import type { Army } from './types';

// Añade aquí nuevos ejércitos que implementen el contrato Army.
export const armies: Army[] = [carrionRetainers, skaven];
