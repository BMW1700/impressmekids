import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { preKTileStatus, buildPreKSections, preKLevelName, sortPreKLevels } from "../preKLevelMap.ts";

describe("Pre-K level map", () => {
  it("a passed level stays green even after a later unfinished attempt", () => {
    assert.equal(preKTileStatus(1, true), "passed");
  });
  it("started but not finished shows try again", () => {
    assert.equal(preKTileStatus(0, true), "retry");
  });
  it("never started is new", () => {
    assert.equal(preKTileStatus(undefined, false), "new");
  });
  it("28 levels fit in one section", () => {
    assert.equal(buildPreKSections(Array.from({ length: 28 })).length, 1);
  });
  it("level 31 starts section 2 numbered 31", () => {
    const s = buildPreKSections(Array.from({ length: 31 }, (_, i) => i));
    assert.equal(s.length, 2);
    assert.equal(s[1].firstNumber, 31);
    assert.deepEqual(s[1].levels, [30]);
  });
  it("names a level by its topic and its words in play order", () => {
    const words = [{ word: "teeth", sort_order: 2 }, { word: "mouth", sort_order: 1 }, { word: "tongue", sort_order: 3 }];
    assert.equal(preKLevelName("Body Parts", words, "body part"), "Body Parts: Mouth, Teeth, Tongue");
  });
  it("puts same-topic levels together in part order, each as its own level", () => {
    const lv = (topic: string | null, worldNumber: number, levelNumber: number) => ({ topic, worldNumber, levelNumber });
    const sorted = sortPreKLevels([
      lv(null, 5, 1), lv("Animals", 23, 2), lv("Body Parts", 50, 3),
      lv("Body Parts", 54, 1), lv("Body Parts", 54, 2), lv("Body Parts", 54, 4),
    ]);
    assert.deepEqual(sorted.map((l) => `${l.worldNumber}:${l.levelNumber}`), ["54:1", "54:2", "50:3", "54:4", "23:2", "5:1"]);
  });
});
