# API 仕様

> **適用条件**: エンドポイントの追加・変更・削除時、リクエスト/レスポンス形式を扱うとき
> **由来**: レスポンス形式とエラーコードを実装ごとにブレさせないため
> **失効条件**: OpenAPI スキーマを導入し生成物が正となった時点で、このファイルは削除する

ベースパス: `/api/tasks`

| メソッド | パス | 説明 | 成功時 |
|---|---|---|---|
| POST | `/api/tasks` | 作成 | 201 |
| GET | `/api/tasks` | 一覧（`?status=todo` で絞り込み） | 200 |
| GET | `/api/tasks/:id` | 単体取得 | 200 |
| PATCH | `/api/tasks/:id` | 部分更新 | 200 |
| DELETE | `/api/tasks/:id` | 削除 | 204 |

ヘルスチェック: `GET /health` → `200 { "status": "ok" }`

## リクエスト

- `POST`: `title` 必須。`description` 任意（既定 `""`）、`status` 任意（既定 `todo`）
- `PATCH`: 全フィールド任意。指定されたフィールドのみ更新する
- 入力検証は `presentation/schemas/` の Zod スキーマで行い、通過後の値をユースケースへ渡す
- 未定義のフィールドは無視せず 400 を返す（`.strict()` を付ける）

## レスポンス

日時は ISO 8601 文字列。フィールドの追加・削除は `presentation/presenters/` のみで行う。

```json
{
  "id": "3f8c...",
  "title": "買い物に行く",
  "description": "",
  "status": "todo",
  "createdAt": "2026-01-01T00:00:00.000Z",
  "updatedAt": "2026-01-01T00:00:00.000Z"
}
```

一覧は `{ "tasks": [...], "total": 3 }`。`total` は絞り込み後の件数。
`DELETE` は 204 で body を返さない。

## エラー

形式を統一する。

```json
{ "error": { "code": "VALIDATION_ERROR", "message": "title must not be empty" } }
```

| 例外 | ステータス | code |
|---|---|---|
| Zod の検証失敗 / `DomainError` | 400 | `VALIDATION_ERROR` |
| `TaskNotFoundError` | 404 | `NOT_FOUND` |
| 未捕捉の例外 | 500 | `INTERNAL_ERROR` |

- `message` は英語、開発者向けの内容にする
- 500 の場合は内部の例外メッセージをそのまま返さない
- 新しいエラーコードを増やすときはこの表を更新する
