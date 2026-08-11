## プロジェクト概要

Hono + TypeScript のタスク管理 REST API。永続化なし（インメモリ）、フロントエンドなし。オニオンアーキテクチャ 4 層（`src/domain` / `src/application` / `src/infrastructure` / `src/presentation`）。

## Session Routine

セッション開始時と終了時に必ず実行する。

### 出勤（開始時）

1. `docs/PROGRESS.md` を読み、現在地と Next Steps を把握する
2. `docs/DECISIONS.md` を読み、過去の決定と却下案を確認する
3. `git log --oneline -5` で直近のコミットを確認する
4. `npm run check` を実行し、リポジトリが整合状態か確認する
5. Next Steps の先頭から着手する。Open Questions があればユーザーに確認する

### 退勤（終了時）

1. `npm run check` を通す
2. 作業差分をコミットする（**コミット前に変更内容とメッセージを提示し、承認を得てから実行**）
3. 設計判断があれば `docs/DECISIONS.md` に追記する
4. `docs/PROGRESS.md` を最新状態に上書きする
5. `chore: update PROGRESS` として PROGRESS のみ単独コミットする（同じく承認を得る）

コミットメッセージは `<type>: <何を> (<なぜ>)`。作業の原子単位ごとに区切る。

## Quick Start

- Setup: `npm ci`
- Dev: `npm run dev`（:3000）
- Test: `npm run test`
- Full verification: `npm run check`（typecheck + test + lint）

## 技術スタック

| 項目           | 採用                          | バージョン  |
| -------------- | ----------------------------- | ----------- |
| ランタイム     | Node.js                       | 24 LTS 以上 |
| フレームワーク | Hono                          | 4.13.x      |
| サーバアダプタ | @hono/node-server             | 2.1.x       |
| 言語           | TypeScript（strict）          | 7.0.x       |
| バリデーション | Zod                           | 4.4.x       |
| バリデータ連携 | @hono/zod-validator           | 0.9.x       |
| テスト         | Vitest                        | 4.1.x       |
| Lint / Format  | Biome                         | 2.5.x       |
| 開発実行       | tsx                           | 4.23.x      |
| ID 生成        | `node:crypto` の `randomUUID` | -           |

バージョンは 2026-08 時点。実際の値は `package.json` が正。ライブラリの追加・メジャーバージョン変更は実装前に確認を取る。

## Hard Constraints

常時適用。違反したら実装をやり直す。

1. 依存方向は `presentation` / `infrastructure` → `application` → `domain` の一方向のみ。逆流禁止
2. `domain/` は外部ライブラリを import しない（Hono・Zod も不可）
3. レイヤーをまたぐ import はパスエイリアス（`@/domain/...`）を使う
4. 永続化はインメモリのみ。DB クライアント・ファイル書き込みを追加しない
5. ライブラリの新規追加は実装前に確認を取る
6. `any` 禁止。型が定まらない場合は `unknown` + 絞り込み
7. エンティティ・値オブジェクトを `presentation` 層に露出しない。DTO を経由する
8. ルートハンドラ内で `try/catch` を書かない。例外は `app.onError` で一元処理する
9. ファイル名は kebab-case、1 ファイル 1 エクスポート
10. 完了報告の前に `npm run check` を通す
11. ユーザーの承認なしにコミット・push しない

## Topic Docs

必要なときだけ読む。

| ドキュメント                 | 読むタイミング                                   |
| ---------------------------- | ------------------------------------------------ |
| `docs/architecture.md`       | ファイル追加時、レイヤー配置に迷ったとき（必読） |
| `docs/api-spec.md`           | エンドポイントの追加・変更時（必読）             |
| `docs/naming-conventions.md` | クラス・ファイルを新規作成するとき               |
| `docs/testing.md`            | テストを書くとき                                 |

ドメインモデルの構造は文書化していない。`src/domain/entities/` と `src/domain/value-objects/` の型定義と JSDoc を直接読む。

## Out of Scope

DB 永続化 / 認証・認可 / フロントエンド・静的配信 / ユーザー管理・担当者割り当て。依頼されたら実装前に確認する。

## 指示の管理

- このファイルは 100 行以内を維持する。増えたら Topic Docs へ切り出す
- Topic Docs は 50〜150 行、冒頭に「適用条件・由来・失効条件」を記載し、失効条件を満たしたルールは削除する
- `docs/PROGRESS.md` は毎回上書き。60 行以内、Completed は直近のみ残す
- `docs/DECISIONS.md` は追記のみ。エントリを削除・書き換えしない
- 恒久ルールに昇格した決定は Topic Docs へ転記し、DECISIONS 側には転記先だけ残す
