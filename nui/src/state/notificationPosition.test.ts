import { describe, expect, it } from "vitest";
import { parseNotificationPosition } from "./notificationPosition";

describe("announcement placement", () => {
  for (const vertical of ["top", "bottom"]) {
    for (const horizontal of ["left", "center", "right"]) {
      const value = vertical + "-" + horizontal;
      it("accepts " + value, () => {
        expect(parseNotificationPosition(value)).toEqual({ vertical, horizontal });
      });
    }
  }

  it.each([
    undefined, null, false, 1, {}, ["bottom-left"],
    "", "-", "top", "bottom-", "-left", "middle-left", "bottom-middle",
    "top-left-extra", "bottom-right-", "top--left", " top-left", "TOP-LEFT",
  ])("falls back to top-center for %j", (value) => {
    expect(parseNotificationPosition(value)).toEqual({
      vertical: "top",
      horizontal: "center",
    });
  });
});
