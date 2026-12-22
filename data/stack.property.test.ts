// stackAnchor turns a /stack group label into the fragment id that the group's <article> carries and that case-study
// stack links point to, so it has to give a clean id for any label and a different id for every group.
import { fc, test } from "@fast-check/vitest";
import { expect } from "vitest";
import { stackAnchor, stackGroups } from "./stack";

test.prop([fc.string()])("an anchor is empty or lowercase words joined by single hyphens", (label) => {
  expect(stackAnchor(label)).toMatch(/^(?:[a-z0-9]+(?:-[a-z0-9]+)*)?$/);
});

test.prop([fc.string()])("an anchor is its own anchor, so a link built from one points at the same id", (label) => {
  expect(stackAnchor(stackAnchor(label))).toBe(stackAnchor(label));
});

test("every stack group has its own non-empty anchor", () => {
  const anchors = stackGroups.map((group) => stackAnchor(group.label));
  expect(anchors.every(Boolean)).toBe(true);
  expect(new Set(anchors).size).toBe(anchors.length);
});
