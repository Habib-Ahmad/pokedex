import { State } from "./state";

export async function commandCatch(state: State, ...args: string[]) {
  const name = args[0];
  console.log(`Throwing a Pokeball at ${name}...`);

  const res = await state.PokeAPI.fetchPokemon(name);
  const rate = calculateCatchRate(res.base_experience);
  const roll = Math.random() * 100;

  if (roll <= rate) {
    console.log(`${name} was caught!`);
    console.log("You may now inspect it with the inspect command.");
    state.pokedex[name] = res;
  } else {
    console.log(`${name} escaped!`);
  }

}

function calculateCatchRate(baseExperience: number): number {
  const pMax = 100;
  const k = 180; // Tune this to change difficulty

  const probability = pMax * (k / (baseExperience + k));

  return Math.round(probability);
}
