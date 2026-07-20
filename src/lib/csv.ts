import type { AssignmentView } from "./types";
import { deliveryLabels, productionLabels, rankLabels } from "./status";

const headers = [
  "targetMonth",
  "nickname",
  "rank",
  "continuousMonths",
  "benefit",
  "productionStatus",
  "deliveryStatus",
  "noteUrl",
  "dueDate"
];

function escapeCell(value: string | number | undefined) {
  const text = String(value ?? "");
  if (/[",\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
}

export function assignmentsToCsv(assignments: AssignmentView[]) {
  const rows = assignments.map((assignment) => [
    assignment.targetMonth,
    assignment.fan.nickname,
    rankLabels[assignment.supportRecord.rank],
    assignment.supportRecord.continuousMonths,
    assignment.benefit.name,
    productionLabels[assignment.productionStatus],
    deliveryLabels[assignment.deliveryStatus],
    assignment.noteLink?.url ?? "",
    assignment.dueDate
  ]);

  return [headers, ...rows]
    .map((row) => row.map((cell) => escapeCell(cell)).join(","))
    .join("\n");
}

export type ImportedAssignmentRow = {
  targetMonth: string;
  nickname: string;
  rank: string;
  noteUrl: string;
};

export function parseSimpleAssignmentCsv(csv: string): ImportedAssignmentRow[] {
  const lines = csv
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const [, ...rows] = lines;

  return rows.map((row) => {
    const [targetMonth, nickname, rank, noteUrl] = row
      .split(",")
      .map((cell) => cell.trim());

    return {
      targetMonth: targetMonth ?? "",
      nickname: nickname ?? "",
      rank: rank ?? "",
      noteUrl: noteUrl ?? ""
    };
  });
}

