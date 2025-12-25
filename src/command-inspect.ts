import { State } from "./state";

export async function commandInspect(state: State, ...args: string[]) {
  const name = args[0];
  const pokemon = state.pokedex[name];

  if (!pokemon) {
    console.log(`You haven't caught ${name} yet!`);
  }

  const statsString = pokemon.stats
    .map((s) => `  -${s.stat.name}: ${s.base_stat}`)
    .join("\n");

  const typesString = pokemon.types.map((t) => `  - ${t.type.name}`).join("\n");

  console.log(`Name: ${pokemon.name}`);
  console.log(`Height: ${pokemon.height}`);
  console.log(`Weight: ${pokemon.weight}`);
  console.log(`Stats:`);
  console.log(statsString);
  console.log(`Types:`);
  console.log(typesString);
}