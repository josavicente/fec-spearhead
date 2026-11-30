export type Weapon = { name: string; attacks: number; hit: number; wound: number; rend: number; damage: number | '1D3'; ability?: string; range?: number; companion?: boolean; chargeDamage?: number };
export type Unit = { image: string; id: string; name: string; count: number; move: number; health: number; save: number; ward: number; control: number; keywords: string; abilityTiming: string; ability: string; weapons: Weapon[] };
export type Rule = { name: string; timing: string; description: string };
export type Army = { id: string; name: string; faction: string; subtitle: string; crest: { image: string; caption: string }; units: Unit[]; traits: Rule[]; regiments: Rule[]; enhancements: Rule[]; phases: { name: string; items: string[] }[] };
