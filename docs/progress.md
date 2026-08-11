# Progress

> 毎セッションの退勤時に**上書き**する。追記して伸ばさない。60 行以内。
> Completed は直近の作業単位のみ残し、古いものは削る（履歴は `git log` が持つ）。

## Current State

- Latest commit: （未着手）
- Test: 未実行
- Lint / Typecheck: 未実行

## Completed

- [ ] （まだなし）

## In Progress

- [ ] プロジェクト初期化（未着手）
  - 対象ファイル: -

## Known Issues

- なし

## Next Steps

1. CLAUDE.mdの技術スタックを参照し、npmで必要なパッケージをインストールする
2. `package.json` / `tsconfig.json` / Biome 設定を作成し、`npm run check` を通せる状態にする
3. `src/domain/` に `Task` エンティティと値オブジェクト（`TaskId` / `TaskTitle` / `TaskStatus`）を実装
4. `src/domain/repositories/` に `TaskRepository` interface を定義
5. `src/infrastructure/repositories/` にインメモリ実装を追加
6. ユースケース（create / list / get / update / delete）を実装

## Open Questions

- 一覧の絞り込みを `TaskRepository` の引数で受けるか、専用メソッドを分けるか（`docs/architecture.md` は引数方式を指定）
- `PATCH` で `status` のみ更新する頻度が高い場合、`PUT /tasks/:id/status` を切り出すか
