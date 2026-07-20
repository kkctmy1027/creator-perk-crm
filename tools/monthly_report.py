#!/usr/bin/env python3
"""Generate a monthly markdown report from Creator Perk CRM CSV export."""

from __future__ import annotations

import argparse
import csv
from dataclasses import dataclass
from pathlib import Path


@dataclass
class AssignmentRow:
    target_month: str
    nickname: str
    rank: str
    continuous_months: str
    benefit: str
    production_status: str
    delivery_status: str
    note_url: str
    due_date: str


def read_rows(path: Path) -> list[AssignmentRow]:
    with path.open(newline="", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        return [
            AssignmentRow(
                target_month=row.get("targetMonth", ""),
                nickname=row.get("nickname", ""),
                rank=row.get("rank", ""),
                continuous_months=row.get("continuousMonths", ""),
                benefit=row.get("benefit", ""),
                production_status=row.get("productionStatus", ""),
                delivery_status=row.get("deliveryStatus", ""),
                note_url=row.get("noteUrl", ""),
                due_date=row.get("dueDate", ""),
            )
            for row in reader
        ]


def build_report(rows: list[AssignmentRow]) -> str:
    month = rows[0].target_month if rows else "unknown"
    undelivered = [row for row in rows if row.delivery_status != "配布済み"]
    missing_note = [row for row in rows if not row.note_url]
    premium = [row for row in rows if "10k" in row.rank]

    lines = [
        f"# {month} Creator Perk Monthly Report",
        "",
        "## Summary",
        "",
        f"- Total assignments: {len(rows)}",
        f"- Undelivered: {len(undelivered)}",
        f"- Missing note links: {len(missing_note)}",
        f"- 10k Premium targets: {len(premium)}",
        "",
        "## Action Required",
        "",
    ]

    if not undelivered and not missing_note:
        lines.append("- No action required.")
    else:
        for row in undelivered:
            lines.append(
                f"- {row.nickname}: {row.benefit} / {row.production_status} / {row.delivery_status}"
            )
        for row in missing_note:
            lines.append(f"- {row.nickname}: note link is missing")

    lines.extend(["", "## 10k Premium", ""])

    if premium:
        for row in premium:
            lines.append(f"- {row.nickname}: {row.continuous_months} months / {row.note_url or 'note TBD'}")
    else:
        lines.append("- No 10k Premium targets this month.")

    return "\n".join(lines) + "\n"


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("csv_path", type=Path)
    args = parser.parse_args()

    rows = read_rows(args.csv_path)
    print(build_report(rows), end="")


if __name__ == "__main__":
    main()

