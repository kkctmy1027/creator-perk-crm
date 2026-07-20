import { describe, expect, it } from "vitest";
import { isActionRequired } from "./status";

describe("isActionRequired", () => {
  it("returns false when production, delivery and note link are complete", () => {
    expect(isActionRequired("completed", "delivered", "https://note.com/example")).toBe(
      false
    );
  });

  it("returns true when note link is missing", () => {
    expect(isActionRequired("completed", "delivered")).toBe(true);
  });

  it("returns true when delivery is not completed", () => {
    expect(isActionRequired("completed", "not_delivered", "https://note.com/example")).toBe(
      true
    );
  });
});

