import { afterEach, beforeEach, describe, expect, it, mock } from "bun:test";
import { loadSkillConfig } from "./load-skill-config";

describe("Load config", () => {
  const readdirMock = mock();
  const readfileMock = mock();

  beforeEach(() => {
    mock.module("../utils/fs", () => ({
      readdir: readdirMock,
      readfile: readfileMock,
    }));

    readdirMock.mockResolvedValue(["skill.toml", "SKILL.md"]);
    readfileMock.mockResolvedValue(`
    [package]
    name = "ui-ux"
    version = "^1.0.0"
    `);
  });

  afterEach(() => {
    mock.clearAllMocks();
  });

  it("Should throw if there is no skill.toml", async () => {
    readdirMock.mockResolvedValue(["package.json"]);

    expect(() => loadSkillConfig("PATH")).toThrow(
      "No skill.toml config for the skill",
    );
  });

  it("Should throw if there is no SKILL.md", async () => {
    readdirMock.mockResolvedValue(["skill.toml"]);

    expect(() => loadSkillConfig("PATH")).toThrow(
      "No SKILL.md in the directory",
    );
  });

  it("Should parse the config", async () => {
    const result = await loadSkillConfig("PATH");

    expect(result).toHaveProperty("name", "ui-ux");
    expect(result).toHaveProperty("version", "^1.0.0");
  });
});
