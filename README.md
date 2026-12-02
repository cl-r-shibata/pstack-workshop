# pstack ワークショップ

AI が書くコードを「信頼できるコード」にするための考え方を、[pstack](https://github.com/cursor/plugins/tree/eb55343ae3a4756eb49fee9367d1e870992414b4/pstack) を題材に 50 分で体験する。
ゴールは、AI 時代のコーディングのマインドセット（メンタルモデル）を持ち帰ること。

## 進め方

```mermaid
flowchart LR
  A["1. 動画<br/>20分"] --> B["2. 原則を読む<br/>5分"]
  B --> C["3. Slop を直すデモ<br/>15分"]
  C --> D["4. 感想<br/>10分"]
  A -. 裏で pstack 実行 .-> C
```

| # | 内容 | 資料 |
|---|---|---|
| 1 | 動画で pstack が生まれた背景を知る | [01-video.md](docs/01-video.md) |
| 2 | 原則ファイルと poteto-mode を読む | [02-reading.md](docs/02-reading.md) |
| 3 | AI Slop なコードに機能を足し、素の AI と pstack を比べる | [03-demo.md](docs/03-demo.md) |
| 4 | 感想を共有する | [04-reflection.md](docs/04-reflection.md) |

進行役は [facilitator.md](docs/facilitator.md) を読む（ネタバレを含むので参加者は見ない）。

## リポジトリ構成

```mermaid
flowchart TD
  R[pstack-workshop] --> D[docs/<br/>各パートの資料]
  R --> S[slop-app/<br/>典型的な AI Slop のカート計算]
  S --> M[main ブランチ<br/>Slop の初期状態]
  S --> P[demo/plain<br/>素の AI で機能追加した結果]
  S --> Q[demo/pstack<br/>pstack で機能追加した結果]
```

## 準備（デモを動かす人だけ）

- Node.js 20 以上
- Claude Code と pstack プラグイン（`/plugin marketplace add cursor/plugins` → `/plugin install pstack@cursor-plugins`）

```bash
cd slop-app
npm install
npm test
```
