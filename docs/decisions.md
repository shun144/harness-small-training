# Design Decisions

> 追記のみ。新しいものを上に置く。既存エントリを削除・書き換えしない。
> 決定を覆す場合は、元エントリを残したまま新エントリで「〇〇の決定を撤回」と書く。
> 恒久ルールに昇格したものは Topic Docs へ転記し、ここには転記先だけ残す。
> 1 エントリ 6 行以内。50 件を超えたら `docs/decisions/<年>.md` へアーカイブする。

## テンプレート

```
## YYYY-MM-DD: 決定の要約
- 決定:
- 理由:
- 却下案:
- 影響 / 制約:
- 関連: <commit hash> / <docs パス>
```

---

## 2026-08-11: TaskStatus の取りうる値を todo / in_progress / done にする
- 決定: `TaskStatus.create()` が受理する値を `todo` `in_progress` `done` の 3 種に限定する
- 理由: `api-spec.md` に値の一覧が明記されておらず、実装時にタスク管理の一般的な状態遷移として定義した
- 却下案: 文字列を無制限に許容（絞り込みや遷移の意味が曖昧になる）
- 影響: 状態を追加する場合は `task-status.ts` の `TASK_STATUS_VALUES` を変更する
- 関連: `src/domain/value-objects/task-status.ts`

## 2026-08-11: リポジトリの戻り値を Promise にする

- 決定: インメモリ実装でも全メソッドを async にする
- 理由: 将来 DB へ差し替える際に呼び出し元のシグネチャ変更を発生させない
- 却下案: 同期メソッド（差し替え時に全ユースケースの修正が必要）
- 影響: テストでも await が必要
- 関連: `docs/architecture.md`

## 2026-08-11: DI コンテナライブラリを使わない

- 決定: `infrastructure/di/` に手書きのファクトリ関数を置く
- 理由: 依存が数個規模でライブラリの学習・設定コストが見合わない
- 却下案: tsyringe / InversifyJS（デコレータと reflect-metadata が必要になる）
- 影響: 依存が増えた場合は再検討する
- 関連: `docs/architecture.md`

## 2026-08-11: 永続化をインメモリに限定する

- 決定: `Map<string, Task>` で保持し、DB を導入しない
- 理由: アーキテクチャ検証が目的。プロセス再起動でデータが消えて問題ない
- 却下案: SQLite（ファイル管理とマイグレーションの手間が目的に見合わない）
- 影響: 水平スケール不可。本番利用しない
- 関連: `CLAUDE.md` Hard Constraints 4

## 2026-08-11: オニオンアーキテクチャを採用する

- 決定: domain / application / infrastructure / presentation の 4 層構成
- 理由: 永続化手段を後から差し替えられる構造を検証するため
- 却下案: レイヤードアーキテクチャ（domain が infrastructure に依存し差し替えが困難）
- 影響: 小規模 API に対してファイル数が多くなる
- 関連: `docs/architecture.md`
