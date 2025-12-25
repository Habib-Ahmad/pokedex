import { cleanInput } from "./repl";
import { describe, expect, test } from "vitest";

describe.each([
  {
    input: "   hello   world   ",
    expected: ["hello", "world"]
  },
  {
    input: "  HELLO   world   ",
    expected: ["hello", "world"]
  },
])("cleanInput($input)", ({ input, expected }) => {
  test(`Expected: ${expected}`, () => {
    const actual = cleanInput(input);
    expect(actual).toEqual(expected);
  })
})