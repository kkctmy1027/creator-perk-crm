# Creator Perk CRM Implementation Plan

## 12-Month Learning Roadmap

| Month | Goal |
|---:|---|
| 1 | HTML / CSS / JavaScript / Git / GitHub基礎 |
| 2 | TypeScript / Reactで特典一覧UIを作る |
| 3 | Next.jsで管理画面と公開ページの骨組みを作る |
| 4 | DB、Prisma、ファン登録、特典登録を実装 |
| 5 | 認証、管理者画面、配布ステータスを実装 |
| 6 | noteリンク管理、CSV出力、検索、絞り込みを実装 |
| 7 | テスト、エラー処理、確認漏れアラートを実装 |
| 8 | README、設計メモ、画面キャプチャを整える |
| 9 | PythonでCSV集計・月次レポート生成ツールを作る |
| 10 | 職務経歴書、GitHub、ポートフォリオ説明を完成 |
| 11 | 求人応募、模擬面接、技術質問対策 |
| 12 | 応募改善、内定獲得、または追加改善 |

## v1 Implementation Boundary

v1 does:

- Use fictional sample data
- Show an admin dashboard
- Show a public creator page
- Export filtered assignments as CSV
- Preview simple CSV import rows
- Show action-required items
- Keep internal memos out of public pages

v1 does not:

- Connect to ColorSing APIs
- Upload images
- Publish note articles
- Store production data
- Expose real fan information

## Acceptance Criteria

- A fan can be represented by nickname only
- 1k / 5k / 10k assignments are visible
- Production and delivery statuses can be changed in the UI
- Missing note links are visible as action-required items
- Filtered data can be exported as CSV
- Public page does not include `internalMemo`
- Mobile viewport has no horizontal overflow after Tailwind/Next build

