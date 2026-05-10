import { describe, expect, it } from "bun:test";
import { JSON5 } from "bun";
import { parseConfig } from "./config";

const input = JSON5.stringify({
  skills: {
    "ui-ux": "^1.0.0",
  },
});

describe("Parse config", () => {
  it("It should retrieve the skills with their versions", () => {
    // biome-ignore lint/style/noNonNullAssertion: For a test, it's all good
    const config = parseConfig(input!);

    expect(config).toHaveProperty("skills");
    const skills = config.skills;

    expect(skills).toHaveProperty("ui-ux", "^1.0.0");
  });
});
