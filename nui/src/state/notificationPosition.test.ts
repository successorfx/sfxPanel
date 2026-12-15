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

  it("parses a valid, an invalid and a valid position independently", () => {
    const first = parseNotificationPosition("bottom-right");
    const second = parseNotificationPosition("middle-left");
    const third = parseNotificationPosition("bottom-right");

    expect(first).toEqual({ vertical: "bottom", horizontal: "right" });
    expect(second).toEqual({ vertical: "top", horizontal: "center" });
    expect(third).toEqual({ vertical: "bottom", horizontal: "right" });

    // Mutating the first result must not leak into later results
    (first as { vertical: string }).vertical = "top";
    (first as { horizontal: string }).horizontal = "left";

    expect(third).toEqual({ vertical: "bottom", horizontal: "right" });
    expect(parseNotificationPosition("bottom-right")).toEqual({ vertical: "bottom", horizontal: "right" });
    expect(parseNotificationPosition("not-valid")).toEqual({ vertical: "top", horizontal: "center" });
    expect(first).not.toBe(third);
  });

  it("returns a fresh fallback object on every invalid input", () => {
    const a = parseNotificationPosition("invalid");
    (a as { vertical: string }).vertical = "bottom";
    expect(parseNotificationPosition("invalid")).toEqual({ vertical: "top", horizontal: "center" });
  });
});
