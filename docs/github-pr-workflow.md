# GitHub PR Workflow

Creator Perk CRMでは、`main` に直接コミットせず、作業ごとにブランチを作ってPull Requestで確認してから取り込みます。

## 初回セットアップ

GitHub CLIの認証状態を確認します。

```bash
gh auth status
```

リモートリポジトリが設定されているか確認します。

```bash
git remote -v
```

## PRを作る流れ

最新の `main` に移動します。

```bash
git switch main
git pull
```

作業用ブランチを作ります。

```bash
git switch -c feature/example-change
```

変更した内容を確認します。

```bash
git status -sb
git diff
```

必要なファイルだけステージしてコミットします。

```bash
git add path/to/file
git commit -m "Add example change"
```

ブランチをGitHubへpushします。

```bash
git push -u origin feature/example-change
```

Pull Requestを作成します。

```bash
gh pr create --base main --head feature/example-change --title "Add example change" --body "変更内容と確認方法を記載します。"
```

## PR作成後に見るもの

```bash
gh pr status
gh pr view --web
```

PRで追加修正が必要になった場合は、同じブランチで修正して再度コミットとpushを行います。既存のPRは自動で更新されます。

```bash
git add path/to/file
git commit -m "Fix example change"
git push
```

## マージ後

PRをマージしたらローカルの `main` を最新化します。

```bash
git switch main
git pull
```

不要になったローカルブランチを削除します。

```bash
git branch -d feature/example-change
```
