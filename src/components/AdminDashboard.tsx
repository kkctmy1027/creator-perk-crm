"use client";

import { useMemo, useState } from "react";
import type {
  AssignmentView,
  Benefit,
  DeliveryStatus,
  NoteLink,
  ProductionStatus,
  SupportRank
} from "@/lib/types";
import {
  deliveryLabels,
  isActionRequired,
  productionLabels,
  rankLabels,
  rankTone
} from "@/lib/status";
import { assignmentsToCsv, parseSimpleAssignmentCsv } from "@/lib/csv";

type AdminDashboardProps = {
  assignments: AssignmentView[];
  benefits: Benefit[];
  noteLinks: NoteLink[];
  targetMonth: string;
};

const rankOptions: Array<SupportRank | "all"> = ["all", "1k", "5k", "10k"];
const productionOptions: Array<ProductionStatus> = [
  "not_started",
  "in_progress",
  "ready_for_note",
  "completed"
];
const deliveryOptions: Array<DeliveryStatus> = [
  "not_delivered",
  "note_drafted",
  "delivered"
];

export function AdminDashboard({
  assignments,
  benefits,
  noteLinks,
  targetMonth
}: AdminDashboardProps) {
  const [query, setQuery] = useState("");
  const [rankFilter, setRankFilter] = useState<SupportRank | "all">("all");
  const [showOnlyActionRequired, setShowOnlyActionRequired] = useState(false);
  const [rows, setRows] = useState(assignments);
  const [newNickname, setNewNickname] = useState("");
  const [newRank, setNewRank] = useState<SupportRank>("1k");
  const [newNoteUrl, setNewNoteUrl] = useState("");
  const [csvInput, setCsvInput] = useState("targetMonth,nickname,rank,noteUrl\n2026-06,新規さん,1k,");

  const filteredRows = useMemo(() => {
    return rows.filter((assignment) => {
      const haystack = [
        assignment.fan.nickname,
        assignment.benefit.name,
        assignment.noteLink?.url ?? "",
        assignment.messageDraft?.body ?? ""
      ]
        .join(" ")
        .toLowerCase();
      const matchesQuery = haystack.includes(query.trim().toLowerCase());
      const matchesRank =
        rankFilter === "all" || assignment.supportRecord.rank === rankFilter;
      const actionRequired =
        !showOnlyActionRequired ||
        isActionRequired(
          assignment.productionStatus,
          assignment.deliveryStatus,
          assignment.noteLink?.url
        );

      return matchesQuery && matchesRank && actionRequired;
    });
  }, [query, rankFilter, rows, showOnlyActionRequired]);

  const metrics = useMemo(() => {
    const delivered = rows.filter((row) => row.deliveryStatus === "delivered").length;
    const missingNote = rows.filter((row) => !row.noteLink?.url).length;
    const actionRequired = rows.filter((row) =>
      isActionRequired(row.productionStatus, row.deliveryStatus, row.noteLink?.url)
    ).length;

    return {
      fans: new Set(rows.map((row) => row.fanId)).size,
      benefits: benefits.length,
      noteLinks: noteLinks.length,
      delivered,
      missingNote,
      actionRequired
    };
  }, [benefits.length, noteLinks.length, rows]);

  function updateProductionStatus(id: string, status: ProductionStatus) {
    setRows((current) =>
      current.map((row) =>
        row.id === id ? { ...row, productionStatus: status } : row
      )
    );
  }

  function updateDeliveryStatus(id: string, status: DeliveryStatus) {
    setRows((current) =>
      current.map((row) =>
        row.id === id ? { ...row, deliveryStatus: status } : row
      )
    );
  }

  function downloadCsv() {
    const csv = assignmentsToCsv(filteredRows);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `creator-perks-${targetMonth}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  function addAssignment() {
    const nickname = newNickname.trim();
    if (!nickname) return;

    const benefit = benefits.find((item) => item.rank === newRank) ?? benefits[0];
    if (!benefit) return;

    const id = `demo-${Date.now()}`;
    const noteLink = newNoteUrl.trim()
      ? {
          id: `note-${id}`,
          title: `${nickname} ${benefit.name}`,
          url: newNoteUrl.trim(),
          isPublic: false
        }
      : undefined;

    const newRow: AssignmentView = {
      id: `assignment-${id}`,
      fanId: `fan-${id}`,
      benefitId: benefit.id,
      targetMonth,
      productionStatus: "not_started",
      deliveryStatus: noteLink ? "note_drafted" : "not_delivered",
      noteLinkId: noteLink?.id,
      dueDate: `${targetMonth}-25`,
      fan: {
        id: `fan-${id}`,
        nickname,
        displayName: nickname,
        internalMemo: "demo-only memo",
        status: "active",
        joinedMonth: targetMonth
      },
      supportRecord: {
        id: `support-${id}`,
        fanId: `fan-${id}`,
        targetMonth,
        rank: newRank,
        continuousMonths: 1,
        pointBand: newRank
      },
      benefit,
      noteLink
    };

    setRows((current) => [newRow, ...current]);
    setNewNickname("");
    setNewRank("1k");
    setNewNoteUrl("");
  }

  const importedRows = parseSimpleAssignmentCsv(csvInput);

  return (
    <main className="min-h-screen bg-paper text-ink">
      <header className="border-b border-line bg-white px-5 py-5">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-bold uppercase text-rose">Admin dashboard</p>
            <h1 className="mt-1 text-2xl font-bold md:text-4xl">Creator Perk CRM</h1>
            <p className="mt-2 text-sm text-ink/65">
              {targetMonth} の歌推し特典、noteリンク、配布状況を管理します。
            </p>
          </div>
          <nav className="flex flex-wrap gap-2 text-sm font-bold">
            <a className="rounded-lg border border-line px-3 py-2" href="/">
              公開ページ
            </a>
            <a className="rounded-lg border border-line px-3 py-2" href="/portfolio">
              ポートフォリオ説明
            </a>
            <button
              className="focus-ring rounded-lg bg-ink px-3 py-2 text-white"
              type="button"
              onClick={downloadCsv}
            >
              CSV出力
            </button>
          </nav>
        </div>
      </header>

      <section className="mx-auto grid w-full max-w-7xl gap-4 px-5 py-6 md:grid-cols-3 xl:grid-cols-6">
        <Metric label="登録ファン" value={metrics.fans} />
        <Metric label="特典定義" value={metrics.benefits} />
        <Metric label="noteリンク" value={metrics.noteLinks} />
        <Metric label="配布済み" value={metrics.delivered} />
        <Metric label="リンク未登録" value={metrics.missingNote} tone="warning" />
        <Metric label="要確認" value={metrics.actionRequired} tone="danger" />
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-4 px-5 pb-6 lg:grid-cols-[1fr_340px]">
        <div className="grid gap-4">
          <div className="grid gap-3 rounded-lg border border-line bg-white p-4 shadow-soft md:grid-cols-[1fr_180px_auto] md:items-end">
            <label className="grid gap-2 text-sm font-bold">
              検索
              <input
                className="focus-ring rounded-lg border border-line px-3 py-2 font-normal"
                placeholder="ニックネーム、特典名、note URL"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
            <label className="grid gap-2 text-sm font-bold">
              ランク
              <select
                className="focus-ring rounded-lg border border-line px-3 py-2 font-normal"
                value={rankFilter}
                onChange={(event) =>
                  setRankFilter(event.target.value as SupportRank | "all")
                }
              >
                {rankOptions.map((option) => (
                  <option key={option} value={option}>
                    {option === "all" ? "すべて" : rankLabels[option]}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm font-bold">
              <input
                type="checkbox"
                checked={showOnlyActionRequired}
                onChange={(event) => setShowOnlyActionRequired(event.target.checked)}
              />
              要確認のみ
            </label>
          </div>

          <div className="overflow-hidden rounded-lg border border-line bg-white shadow-soft">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[980px] border-collapse text-left text-sm">
                <thead className="bg-mist text-xs uppercase text-ink/65">
                  <tr>
                    <th className="px-4 py-3">ファン</th>
                    <th className="px-4 py-3">ランク</th>
                    <th className="px-4 py-3">継続</th>
                    <th className="px-4 py-3">特典</th>
                    <th className="px-4 py-3">制作</th>
                    <th className="px-4 py-3">配布</th>
                    <th className="px-4 py-3">note</th>
                    <th className="px-4 py-3">期限</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRows.map((assignment) => (
                    <tr key={assignment.id} className="border-t border-line align-top">
                      <td className="px-4 py-4">
                        <div className="font-bold">{assignment.fan.nickname}</div>
                        <div className="mt-1 text-xs text-ink/55">
                          {assignment.messageDraft?.isApproved
                            ? "メッセージ承認済み"
                            : "メッセージ確認待ち"}
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex rounded-full border px-3 py-1 text-xs font-bold ${rankTone(
                            assignment.supportRecord.rank
                          )}`}
                        >
                          {rankLabels[assignment.supportRecord.rank]}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        {assignment.supportRecord.continuousMonths}か月
                      </td>
                      <td className="px-4 py-4">
                        <div className="font-bold">{assignment.benefit.name}</div>
                        <div className="mt-1 text-xs text-ink/55">
                          {assignment.benefit.monthTheme}
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <select
                          className="focus-ring rounded-lg border border-line px-2 py-2"
                          value={assignment.productionStatus}
                          onChange={(event) =>
                            updateProductionStatus(
                              assignment.id,
                              event.target.value as ProductionStatus
                            )
                          }
                        >
                          {productionOptions.map((status) => (
                            <option key={status} value={status}>
                              {productionLabels[status]}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-4">
                        <select
                          className="focus-ring rounded-lg border border-line px-2 py-2"
                          value={assignment.deliveryStatus}
                          onChange={(event) =>
                            updateDeliveryStatus(
                              assignment.id,
                              event.target.value as DeliveryStatus
                            )
                          }
                        >
                          {deliveryOptions.map((status) => (
                            <option key={status} value={status}>
                              {deliveryLabels[status]}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="max-w-[220px] px-4 py-4">
                        {assignment.noteLink?.url ? (
                          <a
                            className="break-all text-xs font-bold text-teal underline"
                            href={assignment.noteLink.url}
                          >
                            {assignment.noteLink.title}
                          </a>
                        ) : (
                          <span className="rounded-full bg-rose/10 px-3 py-1 text-xs font-bold text-rose">
                            未登録
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-4">{assignment.dueDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <aside className="grid gap-4">
          <section className="rounded-lg border border-line bg-white p-4 shadow-soft">
            <p className="text-xs font-bold uppercase text-teal">New assignment</p>
            <h2 className="mt-1 text-xl font-bold">特典対象者を追加</h2>
            <div className="mt-4 grid gap-3">
              <label className="grid gap-2 text-sm font-bold">
                ニックネーム
                <input
                  className="focus-ring rounded-lg border border-line px-3 py-2 font-normal"
                  value={newNickname}
                  onChange={(event) => setNewNickname(event.target.value)}
                  placeholder="例: 新規さん"
                />
              </label>
              <label className="grid gap-2 text-sm font-bold">
                ランク
                <select
                  aria-label="新規ランク"
                  className="focus-ring rounded-lg border border-line px-3 py-2 font-normal"
                  value={newRank}
                  onChange={(event) => setNewRank(event.target.value as SupportRank)}
                >
                  {benefits.map((benefit) => (
                    <option key={benefit.id} value={benefit.rank}>
                      {rankLabels[benefit.rank]}
                    </option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2 text-sm font-bold">
                note個別URL
                <input
                  className="focus-ring rounded-lg border border-line px-3 py-2 font-normal"
                  value={newNoteUrl}
                  onChange={(event) => setNewNoteUrl(event.target.value)}
                  placeholder="未作成なら空欄"
                />
              </label>
              <button
                className="focus-ring rounded-lg bg-ink px-3 py-2 font-bold text-white disabled:cursor-not-allowed disabled:bg-ink/35"
                type="button"
                onClick={addAssignment}
                disabled={!newNickname.trim()}
              >
                追加
              </button>
            </div>
          </section>

          <section className="rounded-lg border border-line bg-white p-4 shadow-soft">
            <p className="text-xs font-bold uppercase text-rose">Action required</p>
            <h2 className="mt-1 text-xl font-bold">確認漏れ</h2>
            <div className="mt-4 grid gap-3">
              {rows
                .filter((assignment) =>
                  isActionRequired(
                    assignment.productionStatus,
                    assignment.deliveryStatus,
                    assignment.noteLink?.url
                  )
                )
                .map((assignment) => (
                  <article key={assignment.id} className="rounded-lg border border-line p-3">
                    <div className="font-bold">{assignment.fan.nickname}</div>
                    <p className="mt-1 text-sm leading-6 text-ink/65">
                      {assignment.noteLink?.url
                        ? "配布状態または制作状態を確認"
                        : "note個別記事URLが未登録"}
                    </p>
                  </article>
                ))}
            </div>
          </section>

          <section className="rounded-lg border border-line bg-white p-4 shadow-soft">
            <p className="text-xs font-bold uppercase text-teal">CSV import preview</p>
            <h2 className="mt-1 text-xl font-bold">CSV取込プレビュー</h2>
            <textarea
              className="focus-ring mt-4 min-h-28 w-full rounded-lg border border-line p-3 text-sm"
              value={csvInput}
              onChange={(event) => setCsvInput(event.target.value)}
            />
            <div className="mt-3 grid gap-2">
              {importedRows.map((row, index) => (
                <div key={`${row.nickname}-${index}`} className="rounded-lg bg-mist px-3 py-2 text-sm">
                  {row.targetMonth} / {row.nickname} / {row.rank || "rank未入力"}
                </div>
              ))}
            </div>
          </section>
        </aside>
      </section>
    </main>
  );
}

function Metric({
  label,
  value,
  tone = "default"
}: {
  label: string;
  value: number;
  tone?: "default" | "warning" | "danger";
}) {
  const toneClass =
    tone === "danger"
      ? "text-rose"
      : tone === "warning"
        ? "text-gold"
        : "text-teal";

  return (
    <article className="rounded-lg border border-line bg-white p-4 shadow-soft">
      <p className="text-xs font-bold uppercase text-ink/55">{label}</p>
      <strong className={`mt-2 block text-3xl ${toneClass}`}>{value}</strong>
    </article>
  );
}
