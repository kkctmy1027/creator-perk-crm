import { describe, expect, it } from "vitest";
import { assignments } from "./sample-data";
import { assignmentsToCsv, parseSimpleAssignmentCsv } from "./csv";

describe("assignmentsToCsv", () => {
  it("exports assignment rows with headers", () => {
    const csv = assignmentsToCsv(assignments);

    expect(csv).toContain("targetMonth,nickname,rank");
    expect(csv).toContain("月城さん");
    expect(csv).toContain("10k Premium");
  });
});

describe("parseSimpleAssignmentCsv", () => {
  it("parses imported target rows", () => {
    const rows = parseSimpleAssignmentCsv(
      "targetMonth,nickname,rank,noteUrl\n2026-06,新規さん,1k,"
    );

    expect(rows).toEqual([
      {
        targetMonth: "2026-06",
        nickname: "新規さん",
        rank: "1k",
        noteUrl: ""
      }
    ]);
  });
});

