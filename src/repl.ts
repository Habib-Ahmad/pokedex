import { State } from "./state.js";

export function cleanInput(input: string): string[] {
  const arr = input.trim().toLowerCase().split(" ");
  return arr.filter((word) => word.length > 0)
}

export function startREPL(state: State) {
  state.interface.on("line", async (input) => {
    const cleanedInput = cleanInput(input);
    const command = cleanedInput[0];
    const args = cleanedInput.slice(1);

    if (command in state.commands) {
      try {
        await state.commands[command].callback(state, ...args);
      } catch (e: any) {
        console.error(e.message);
      }
    } else {
      console.log("Unknown command");
    }

    state.interface.prompt();
  });
}
