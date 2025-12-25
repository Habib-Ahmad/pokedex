import type { CLICommand } from "./command";

export function commandHelp(commands: Record<string, CLICommand>) {

  Object.keys(commands).forEach((cmd, idx) => {
    console.log(`${idx + 1}. ${commands[cmd].name}: ${commands[cmd].description}`)
  });

  console.log("This is the help message");
};