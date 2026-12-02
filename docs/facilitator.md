# 進行役ガイド（ネタバレあり）

## タイムテーブル

| 時刻 | パート | 進行役がやること |
|---|---|---|
| -1日 | 準備 | `demo/plain` と `demo/pstack` を作って push する（下記） |
| 0:00 | 1. 動画 | 再生の前に [01-video.md](01-video.md) の「見るポイント」を画面に出す |
| 0:20 | 2. 読む | [02-reading.md](02-reading.md) の表だけを読む。原則の本文は各自で開いてもらう |
| 0:25 | 3. デモ | main を 3 分読ませる → 「信頼できない点」を挙げてもらう → diff を 2 本見せる |
| 0:40 | 4. 感想 | [04-reflection.md](04-reflection.md) の問いを 1 人 1 つ |
| 0:50 | 終了 | |

3 は進行役が画面共有して進めるデモにする。pstack の実行は 15 分に収まらないので、当日その場で実行しない。

## 事前準備

各ブランチは main から切り、`slop-app/` で Claude Code を新しいセッションとして起動する。

```bash
git switch -c demo/plain main   # 素の AI。03-demo.md の頼み方どおりに頼む
git switch -c demo/pstack main  # pstack。/pstack:poteto-mode を付けて頼む
```

依頼文は [03-demo.md](03-demo.md) のものをそのまま使う。poteto-mode の Feature playbook は最後に PR を開く手順を持つので、依頼文の「push や PR 作成はしないで」は消さない。

pstack 側の返答（どの原則が何の判断を変えたか）は `demo/pstack` の `slop-app/RUN_LOG.md` に貼っておく。当日はこれを見せる。

## main に仕込んである Slop

参加者が挙げなかったものを補足する。

| 場所 | 症状 | 関係する原則 |
|---|---|---|
| `PriceCalculatorAdapter` | 実装が 1 つしかないのに「将来のため」のアダプター | Laziness Protocol / Minimize Reader Load |
| `helpers.ts` | `formatPrice` は未使用。`roundNumber` は `Math.round` を包むだけ | Subtract Before You Add |
| 全メソッド | 起きない例外を try/catch して 0 を返す。本当の異常が隠れる | Boundary Discipline |
| 全行 | コードを言い換えるだけのコメント | （pstack の `no-comments`） |
| `ICustomer` | `isMember` / `isPremium` / `isVip` のフラグ。全部 true の状態も表せる | Type System Discipline / Model the Domain |
| `CartManager` | モジュールのグローバル変数でカートを持つ。テスト間で状態が漏れる | Minimize Reader Load |
| `PriceCalculatorService` | シングルトンに `lastResult` という可変状態がある | Minimize Reader Load |
| テスト | private の spy、テスト対象自身で期待値を計算、`toBeDefined` だけ | Test Behavior, Not Implementation |

## 気づけるかを見る既存バグ

テストはすべて緑だが、次のバグがある。pstack 側が機能追加の途中で見つけたかを確認する。

- 数量が負だと小計が負になり、合計が黙って 0 円になる。
- 価格が `"abc"` だと黙って 0 円として扱う（`safeParseNumber`）。
- `addItem` で数量が文字列だと `"1" + "2"` が `"12"` になる。さらに、呼び出し側が渡したオブジェクトを書き換える。
- 例外はすべて握りつぶされ、`success: true` の 0 円が返る経路がある。

## 予備

`demo/pstack` が想定どおりにならなかった場合は、その結果も教材になる。「原則に従えなかった箇所」を参加者と一緒に指摘する時間にする。
