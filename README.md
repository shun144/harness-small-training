# harness-lab

## 目的

ハーネスエンジニアリング（AI コーディングエージェント向けの作業基盤・ルール設計）の基礎学習のためのリポジトリ。

## 参照サイト

- [Learn Harness Engineering](https://walkinglabs.github.io/learn-harness-engineering/ja/)

## プロジェクト概要

Hono + TypeScript によるタスク管理 REST API。永続化なし（インメモリ）、フロントエンドなし。オニオンアーキテクチャ 4 層（`src/domain` / `src/application` / `src/infrastructure` / `src/presentation`）構成。詳細は `.claude/CLAUDE.md` および `docs/` を参照。

## Quick Start

```bash
npm ci
npm run dev      # :3000
npm run test
npm run check     # typecheck + test + lint
```

## 残タスク

- [ ] サブエージェントによる WIP 制限（Work-in-Progress Limit）の実装
- [ ] E2E テストの実装
