import { it } from "node:test";
import assert from "node:assert/strict";
import { navigateAfterSignIn } from "../postLoginNavigation.ts";

it("successful sign-in opens the main homepage, not the RPG dashboard", () => {
  const calls: Array<{ path: string; replace: boolean }> = [];
  navigateAfterSignIn((path, options) => calls.push({ path, ...options }));
  assert.deepEqual(calls, [{ path: "/", replace: true }]);
});