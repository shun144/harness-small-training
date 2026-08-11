# Progress

> 毎セッションの退勤時に**上書き**する。追記して伸ばさない。60 行以内。
> Completed は直近の作業単位のみ残し、古いものは削る（履歴は `git log` が持つ）。

## Current State

- Latest commit: （このセッションでコミット予定）
- Test: 35 件 全通過
- Lint / Typecheck: 通過（`npm run check`）

## Completed

- [x] プロジェクト初期化（package.json / tsconfig.json / biome.json / vitest.config.ts）
- [x] domain 層（Task エンティティ、TaskId/TaskTitle/TaskDescription/TaskStatus、DomainError、TaskRepository interface）
- [x] application 層（DTO、5 ユースケース、TaskNotFoundError）
- [x] infrastructure 層（InMemoryTaskRepository、DI ファクトリ）
- [x] presentation 層（Zod スキーマ、routes、presenters、errorHandler、app.ts、index.ts）
- [x] 各層のテスト作成（domain / application / presentation）
- [x] `npm run dev` での手動疎通確認（201/200/204/400/404 を確認）

## In Progress

- [ ] なし

## Known Issues

- なし

## Next Steps

1. 必要であれば `docs/api-spec.md` に記載のないエッジケース（PATCH で空オブジェクトを送った場合の挙動など）のテスト追加を検討する
2. CI 導入や Biome の `recommended` → `preset` 移行が今後の Biome バージョンアップで必要になる可能性がある

## Open Questions

- （2026-08-11 実装時点でクローズ）一覧の絞り込みは `TaskRepository.findAll(filter?)` の引数方式を採用した
- （2026-08-11 実装時点でクローズ）`PATCH /api/tasks/:id` のみを実装し、`status` 専用エンドポイントは切り出していない。更新頻度の実データが無いため
