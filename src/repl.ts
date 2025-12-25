import { createInterface } from "node:readline";
import { getCommands } from "./command.js";

export function cleanInput(input: string): string[] {
  const arr = input.trim().toLowerCase().split(" ");
  return arr.filter((word) => word.length > 0)
}


export function startREPL() {

  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "pokedex > "
  })

  console.log("Welcome to the Pokedex!");
  rl.prompt();

  rl.on("line", (input) => {
    const commands = getCommands();

    switch (input) {
      case "exit":
        commands[input].callback(commands);
        break;

      case "help":
        commands[input].callback(commands);
        break;

      default:
        console.log("Unknown command")
        break;
    }

    rl.prompt();
  })
}
