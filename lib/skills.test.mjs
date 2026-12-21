import assert from "node:assert/strict";
import { test } from "node:test";
import { detectSkills } from "./skills.ts";

test("finds skills from names and related tools", () => {
  assert.deepEqual(
    detectSkills("Offline-first survey app in React Native with a Django API on Postgres, designed in Figma"),
    ["React Native", "Python", "REST APIs", "SQL", "Figma"]
  );
});

test("React Native does not also suggest React, but plain React does", () => {
  assert.deepEqual(detectSkills("react-native app"), ["React Native"]);
  assert.deepEqual(detectSkills("A ReactJS dashboard"), ["React", "Data analysis"]);
});

test("skips skills already chosen, ignoring case", () => {
  assert.deepEqual(detectSkills("Figma and UX research", ["figma"]), ["UI/UX"]);
});

test("does not match inside other words", () => {
  assert.deepEqual(detectSkills("A reactive, nodal javascripty mongoose rapid thing"), []);
});
