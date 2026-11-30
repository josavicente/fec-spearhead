import { defineConfig } from 'vite';
import { armies } from './src/data';
import { matchups } from './src/data/matchups';

export default defineConfig({
  plugins: [{
    name: 'validate-matchups',
    buildStart() {
      const missing = armies.flatMap(army => armies
        .filter(opponent => opponent.id !== army.id)
        .filter(opponent => (matchups[army.id]?.[opponent.id]?.filter(advice => advice.trim()).length ?? 0) < 4)
        .map(opponent => `${army.name} contra ${opponent.name}`));
      if (missing.length) this.error(`Faltan las cuatro tácticas de enfrentamiento:\n${missing.join('\n')}`);
    },
  }],
});
