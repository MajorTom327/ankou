import { describe, expect, it } from "bun:test";
import {
  findMatchingVersion,
  orderVersion,
  skillArchiveKey,
  skillArchivePrefix,
} from "./version";

describe("Verify availability version", () => {
  it("Should return the version if it exist", async () => {
    const matching = findMatchingVersion(["1.0.0", "1.0.1"], "1.0.0");

    expect(matching).toEqual("1.0.0");
  });

  it("Should return upper version when match up", async () => {
    const matching = findMatchingVersion(["2.0.0", "1.0.1"], "^1.0.0");

    expect(matching).toEqual("1.0.1");
  });

  it("Should return maximum version when not having a version to lookup", async () => {
    const matching = findMatchingVersion(["2.0.0", "1.0.1"]);

    expect(matching).toEqual("2.0.0");
  });

  it("Should return null if there is no version", async () => {
    const matching = findMatchingVersion([], "1.0.0");

    expect(matching).toEqual(null);
  });

  it("Should return null if no version match", async () => {
    const matching = findMatchingVersion(["2.0.0", "1.0.1"], "1.0.0");

    expect(matching).toEqual(null);
  });
});

describe("Ordering Version", () => {
  it("Should order the versions correctly", () => {
    const versions = ["1.0.0", "2.0.0", "1.0.2"];

    const results = orderVersion(versions);

    expect(results).toEqual(["2.0.0", "1.0.2", "1.0.0"]);
  });
});

describe("Skill archive keys", () => {
  it("Should use the registry path shared by publish and install", () => {
    expect(skillArchivePrefix("form")).toEqual("skills/form/");
    expect(skillArchiveKey("form", "1.0.0")).toEqual("skills/form/1.0.0.zip");
  });
});
