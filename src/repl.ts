import { createInterface } from "node:readline";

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

  rl.prompt();

  rl.on("line", (input) => {
    const cleanedInput = cleanInput(input);

    if (!cleanedInput.length) {
      rl.prompt();
      return;
    }

    console.log("Your command was:", cleanedInput[0]);
    rl.prompt();
  })
}