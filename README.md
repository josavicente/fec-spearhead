# Spearhead Companion

Chuletas de batalla en español para **Vasallos Carroñeros** (Cortes Comecarne) y **Manada Homicida de Crixxit** (Skaven), **Hermandad Vigilante** (Forjados en la Tormenta) **Guardia del Osario** (Cortes Comecarne) **Centinelas de Ascuagarda** (Ciudades de Sigmar) y **Guardia Mareal Akheliana** (Profundos Idoneth). Incluye perfiles, reglas, estrategias con diagramas orientativos, marcadores de uso, listas de turno y controles específicos: hazañas y calculadora de daño para Vasallos; ratas bomba y habilidad de regimiento para Skaven; órdenes, Grifocórvido, delirios y recordatorios para las demás fuerzas. La partida se guarda en el navegador.

La aplicación comienza sin ejército seleccionado y organiza la partida en pestañas de Principal, Unidades, Estrategias, Enfrentamientos y Calculadora. Incluye actualmente **6 Spearheads**, cada una con una paleta de colores propia. Consulta el [registro de cambios](CHANGELOG.md) para ver las novedades.

## Desarrollo

Requiere Node.js 18 o superior y npm.

```sh
npm install
npm run dev
npm run build
npm run preview
```

La aplicación usa React, TypeScript y Vite. El build estático se genera en `dist/`.

## Añadir una Spearhead

Los tipos compartidos están en `src/data/types.ts`. Define un ejército en `src/data/` y regístralo en `src/data/index.ts`; añade sus tácticas contra todos los ejércitos existentes y las de cada ejército existente contra el nuevo en `src/data/matchupsA.ts` o `src/data/matchupsB.ts`. Cada cruce debe incluir al menos cuatro consejos en este orden: despliegue, pantallas y amenazas, objetivos y ventana de ataque. La compilación comprueba que no falten; los perfiles, reglas y fases se representan a partir de esos datos. Cada facción con mecánicas diferentes necesita sus propias herramientas de partida. La calculadora actual solo está disponible para Vasallos Carroñeros; no contempla los críticos ni el daño variable de Skaven. Cada ejército dispone de una clave de almacenamiento independiente.

Referencia: PDF oficiales de Vasallos Carroñeros, Ciudad de la Ceniza, Forjados en la Tormenta, Guardia del Osario y Profundos Idoneth facilitados por el usuario. Guía no oficial; no se han comprobado erratas posteriores ni se incluyen las reglas generales del juego.

Las fotografías de las fichas proceden de los PDF oficiales facilitados y se incluyen localmente para poder consultarlas sin conexión. Cada habilidad indica cuándo puede usarse.
