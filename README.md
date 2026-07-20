# Creator Perk CRM

個人クリエイター向けの特典管理CRMです。  
歌配信の「歌推し特典」を題材に、1k / 5k / 10k特典、noteリンク、配布状況、個別メッセージ、公開ページを管理します。

## Portfolio Story

VBAで部署内の申請・チェック業務を改善し、30分かかっていた作業を5分に短縮した経験を、Webアプリ開発に発展させたポートフォリオです。

元の業務改善:

- 同じ部署の人が使う業務ツール
- 申請管理、チェック、一覧作成、CSV出力、入力チェックを自動化
- 手入力、確認漏れ、ミス、集計時間を削減

Webアプリでの再設計:

- 申請対象を「歌推し特典対象者」に置き換える
- チェック対象を「制作状況、noteリンク、配布状態」に置き換える
- CSV出力、検索、絞り込み、確認漏れ一覧を実装する
- 管理画面と公開ページを分け、非公開メモを外に出さない

## Features

### Admin

- ファンをニックネーム中心で管理
- 1k / 5k / 10kの応援ランク管理
- 月ごとの特典対象者管理
- 制作状態: 未作成 / 作成中 / note準備済み / 制作完了
- 配布状態: 未配布 / note下書き済み / 配布済み
- note個別記事URLの管理
- 個別メッセージ下書きの確認
- 検索、ランク絞り込み、要確認フィルタ
- CSV出力
- CSV取込プレビュー
- noteリンク登録漏れの一覧表示

### Public Page

- 配信者プロフィール導線
- 今月の特典説明
- 1k / 5k / 10kの違い
- メンバーシップ特典案内
- noteホーム記事への導線
- 歌える曲リスト
- 配信予定

公開ページには、内部メモや非公開の個別note URLを表示しません。

## Tech Stack

- Next.js
- TypeScript
- React
- PostgreSQL
- Prisma
- Auth.js planned
- Tailwind CSS
- Vitest
- Playwright
- Vercel

v1のUIは安全な架空サンプルデータで動きます。PrismaスキーマはDB化するための設計として含めています。

## Getting Started

```bash
npm install
cp .env.example .env
npm run dev
```

Database-backed mode:

```bash
npm run prisma:generate
npm run prisma:migrate
npm run seed
```

Quality checks:

```bash
npm run typecheck
npm run test
npm run test:e2e
```

## App Routes

- `/`: ファン向け公開ページ
- `/admin`: 特典管理ダッシュボード
- `/portfolio`: 採用向けの制作背景説明

## Data Model

- `Fan`: ニックネーム、表示名、内部メモ、活動状態
- `SupportRecord`: 対象月、応援ランク、継続月数、ポイント帯
- `Benefit`: 1k / 5k / 10kごとの特典定義
- `BenefitAssignment`: 特典対象者、制作状態、配布状態、期限
- `NoteLink`: noteホームURL、個別記事URL、公開可否
- `MessageDraft`: 個別メッセージ下書き
- `Song`: 歌える曲リスト
- `StreamSchedule`: 配信予定

## Roadmap

### v1

- サンプルデータで管理画面と公開ページを実装
- CSV出力と取込プレビュー
- 確認漏れ一覧
- Prismaスキーマ
- Vitest / Playwrightテスト雛形

### v2

- PostgreSQL接続
- Prisma Client経由のCRUD
- Auth.jsによる管理画面保護
- CSVインポートの永続化
- noteリンクのバリデーション

### v3

- Pythonによる月次CSV集計
- AIによる個別メッセージ下書き支援
- 複数クリエイター対応
- 画像アップロード

## Python Report Tool

CSV出力後の運用補助として、月次レポート生成ツールを同梱しています。

```bash
python3 tools/monthly_report.py sample/assignments.csv
```

このツールは、未配布、noteリンク未登録、10k対象者をMarkdownで整理します。

## Interview Pitch

VBAで部署内の申請・チェック業務を改善し、30分かかっていた作業を5分に短縮した経験があります。  
その経験をWebアプリ開発に発展させ、個人クリエイター向けに特典対象者、noteリンク、配布状況、個別メッセージを管理できるCreator CRMを設計・実装しました。

このアプリでは、管理画面と公開ページを分け、公開してはいけない内部メモや個別URLを外に出さないようにしています。  
CRUD、検索、CSV、ステータス管理、データ設計、テストを含む、実務に近いWebアプリとして作っています。
