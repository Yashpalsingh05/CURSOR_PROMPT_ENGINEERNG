import { describe, expect, it } from "vitest";
import { canTransition } from "../../src/backend/services/ticket-status-service";

describe("ticket status state machine", () => {
  it.each([
    ["OPEN", "IN_PROGRESS"], ["IN_PROGRESS", "RESOLVED"], ["RESOLVED", "CLOSED"], ["OPEN", "CANCELLED"], ["IN_PROGRESS", "CANCELLED"],
  ] as const)("allows %s to %s", (current, next) => expect(canTransition(current, next)).toBe(true));
  it.each([["OPEN", "RESOLVED"], ["IN_PROGRESS", "OPEN"], ["RESOLVED", "CANCELLED"], ["CLOSED", "OPEN"], ["CANCELLED", "OPEN"]] as const)(
    "rejects %s to %s", (current, next) => expect(canTransition(current, next)).toBe(false),
  );
});
