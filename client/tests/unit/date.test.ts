import { describe, expect, it } from "vitest"
import { formatDate } from "../../app/utils/date"

describe("formatDate", () => {
  it("format an ISO date to a readable date", () => {
    expect(formatDate("2015-01-01")).toBe("January 1, 2015");
  })
})