// @vitest-environment happy-dom
// Mounts /stack in a DOM and fails on any React warning, such as a duplicate key in a list. React checks keys while it
// reconciles on the client, so a server render (renderToStaticMarkup) would not catch it.
import { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, test, vi } from "vitest";
import StackPage from "./page";

// React only reports act() problems when it knows it runs in a test.
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

test("the stack page mounts without a React warning, so two evidence links to one case study don't share a key", async () => {
  // 1a3ee1a: evidence items were keyed by href, and two items linking to the same case study warned about a duplicate
  // key. They are keyed by label now.
  const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
  const container = document.createElement("div");
  const root = createRoot(container);
  await act(async () => root.render(<StackPage />));
  expect(container.textContent).toContain("Evidence");
  expect(consoleError.mock.calls.map((call) => String(call[0]))).toEqual([]);
  await act(async () => root.unmount());
});
