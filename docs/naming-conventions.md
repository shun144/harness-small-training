# 命名規則

> **適用条件**: ファイル・クラス・関数を新規作成するとき、既存名をリネームするとき
> **由来**: 1 ファイル 1 エクスポート方針とファイル名の対応を機械的に決め、探索コストを下げるため
> **失効条件**: Biome のルールで機械的に強制できるようになった項目は、この表から削除する

## ファイル・ディレクトリ

- ファイル名・ディレクトリ名は kebab-case（`task-repository.ts`, `value-objects/`）
- ディレクトリ名は複数形（`entities/`, `usecases/`）。レイヤー名（`application` 等）は単数形
- 1 ファイル 1 エクスポート。ファイル名はエクスポート対象をケバブ化したもの
  - `Task` → `task.ts`
  - `TaskRepository` → `task-repository.ts`
  - `InMemoryTaskRepository` → `in-memory-task-repository.ts`
- テストは対象と同名 + `.test.ts`。`tests/` 配下に `src/` と同じ階層で置く
- `index.ts` による再エクスポートは作らない。import は実ファイルを直接指す

## 識別子

| 対象 | 規則 | 例 |
|---|---|---|
| クラス・型・interface | PascalCase | `Task`, `TaskRepository` |
| 変数・関数・メソッド | camelCase | `findById`, `createdAt` |
| 定数（モジュールレベル） | UPPER_SNAKE_CASE | `MAX_TITLE_LENGTH` |
| Zod スキーマ | camelCase + `Schema` | `createTaskSchema` |
| ユースケース | 動詞 + 名詞 + `UseCase` | `CreateTaskUseCase` |
| リポジトリ実装 | 実装方式 + interface 名 | `InMemoryTaskRepository` |
| エラークラス | 事象 + `Error` | `TaskNotFoundError` |
| DTO | 用途 + `Input` / `Output` | `CreateTaskInput` |
| 真偽値 | `is` / `has` / `can` 接頭辞 | `isCompleted` |

- interface に `I` 接頭辞を付けない
- 略語は使わない（Hono 慣用の `c`, `req`, `res` は可）
- リポジトリのメソッドは `find` / `save` / `delete` を基本形にする。`get` は使わない
