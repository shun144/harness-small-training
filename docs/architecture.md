# アーキテクチャ

> **適用条件**: `src/` にファイルを追加・移動するとき、責務の配置に迷ったとき
> **由来**: オニオンアーキテクチャ採用の設計判断。層の逆流を防ぎ、インメモリ実装を後から DB へ差し替え可能にするため
> **失効条件**: アーキテクチャ方針を変更した場合はこのファイルごと差し替える

## ディレクトリ構成

```
src/
├── domain/                  # 最内層：外部への依存ゼロ
│   ├── entities/
│   ├── value-objects/
│   ├── repositories/        # interface のみ
│   └── errors/
├── application/             # ユースケース層
│   ├── usecases/
│   ├── dto/
│   └── errors/
├── infrastructure/          # 技術的詳細の実装
│   ├── repositories/        # インメモリ実装
│   └── di/
└── presentation/            # 最外層：HTTP
    ├── routes/
    ├── schemas/             # Zod スキーマ
    ├── middlewares/
    └── presenters/
tests/                       # src と同じ階層構造
```

`src` 直下に Hono インスタンス組み立て用ファイルとサーバ起動エントリポイントを置く。新しいレイヤーやディレクトリを増やさない。迷ったら既存の配置に合わせる。

## 依存方向

```
presentation ──▶ application ──▶ domain
infrastructure ─────────────────▶ domain
        （DI で application に注入）
```

- `domain/` は他レイヤーも外部ライブラリも import しない
- `application/` が import してよいのは `domain/` のみ。Hono の型（`Context` 等）を持ち込まない
- `infrastructure/` は `domain/repositories` の interface を実装する
- `presentation/` はユースケースを呼ぶだけ。ビジネスルールを書かない

## ドメイン層の設計

構造（フィールドと型）はコード側の型定義が正。ここには制約だけ書く。

- エンティティは不変。状態変更は新インスタンスを返すメソッド（`withStatus()` 等）で行う
- 値オブジェクトは静的ファクトリ `create()` で生成し、不正値は `DomainError` を throw する。`new` は private
- フィールドは `private readonly`、公開は getter 経由
- 不変条件は値オブジェクトに閉じ込める。ユースケース側で再検証しない

## DI

- `infrastructure/di/` に手書きのファクトリ関数を置く。DI コンテナライブラリは使わない
- ユースケースはコンストラクタ引数でリポジトリ interface を受け取る
- 組み立てはエントリポイント側で 1 回だけ行い、Hono のルートに注入する

## リポジトリ

- インメモリ実装は `Map<string, Task>` を保持する
- 戻り値は `Promise` にする（DB 差し替え時にシグネチャを変えないため）
- 見つからない場合は `undefined` を返す。`null` は使わない
- 一覧は登録順（`createdAt` 昇順）を保証する
- 絞り込み条件はリポジトリの引数で受ける。ユースケース側で全件取得してから filter しない

## エラー処理

- ドメイン制約違反は `domain/errors/`、ユースケース都合の失敗は `application/errors/` に定義する
- ルートハンドラ内で `try/catch` を書かない。例外は throw したまま `app.onError` へ渡す
- HTTP ステータスへの変換は `presentation/middlewares/` のエラーハンドラに集約する（対応表は `api-spec.md`）

## 型方針

- `any` 禁止。型が定まらない場合は `unknown` + 絞り込み
- `null` ではなく `undefined` を使う
- 型アサーション（`as`）は Zod 通過後のパース結果など、安全性が明らかな箇所のみ
