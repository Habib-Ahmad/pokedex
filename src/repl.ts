import { State } from "./state.js";

export function cleanInput(input: string): string[] {
  const arr = input.trim().toLowerCase().split(" ");
  return arr.filter((word) => word.length > 0)
}

export function startREPL(state: State) {
  state.interface.on("line", (input) => {
    const cleanedInput = cleanInput(input);
    const command = cleanedInput[0];

    if (command in state.commands) {
      state.commands[command].callback(state);
    } else {
      console.log("Unknown command");
    }

    state.interface.prompt();
  });
}
