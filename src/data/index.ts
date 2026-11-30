import { idoneth } from './idoneth';
import { cities } from './cities';
import { carrionRetainers } from './carrionRetainers';
import { secondFec } from './secondFec';
import { stormcast } from './stormcast';
import { skaven } from './skaven';
import type { Army } from './types';

// Añade aquí nuevos ejércitos que implementen el contrato Army.
export const armies: Army[] = [carrionRetainers, skaven, stormcast, secondFec, cities, idoneth];
