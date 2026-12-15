interface NotificationPosition {
  vertical: "top" | "bottom";
  horizontal: "left" | "center" | "right";
}

export function parseNotificationPosition(value: unknown): NotificationPosition {
  if (typeof value === "string") {
    const parts = value.split("-");
    const [vertical, horizontal] = parts;
    if (
      parts.length === 2 &&
      (vertical === "top" || vertical === "bottom") &&
      (horizontal === "left" || horizontal === "center" || horizontal === "right")
    ) {
      return { vertical, horizontal };
    }
  }

  return { vertical: "top", horizontal: "center" };
}
