import { State } from "./state";

export async function commandHelp(state: State) {
  const { commands } = state;

  Object.keys(commands).forEach((cmd, idx) => {
    console.log(`${idx + 1}. ${commands[cmd].name}: ${commands[cmd].description}`)
  });
};