# 3. Slop なコードに機能を足す（15分）

`slop-app/` はショッピングカートの金額計算。
テストは 8 件すべて通る。
同じ機能追加を「素の AI」と「pstack」に頼み、結果を比べる。

## 追加する機能

> 会員ランクに Gold を追加する。Gold の割引率は 15%。
> 全ランク共通で、1 回の会計の割引額は 5,000 円までとする。

## 2 つの実行

2 つの頼み方の違いは、先頭の `/pstack:poteto-mode` の有無だけにする。

| ブランチ | 頼み方 |
|---|---|
| `demo/plain` | `<依頼文>` |
| `demo/pstack` | `/pstack:poteto-mode <依頼文>` |

依頼文:

```text
slop-app に次の機能を追加して。会員ランクに Gold を追加する。Gold の割引率は 15%。全ランク共通で、1 回の会計の割引額は 5,000 円までとする。終わったら動作した証拠を見せて。今のブランチにコミットするだけで、push や PR 作成はしないで。
```

```mermaid
sequenceDiagram
  participant F as 進行役
  participant P as 素の AI
  participant Q as pstack
  Note over F,Q: 事前に両方実行してブランチに保存
  F->>P: 依頼文
  P-->>F: demo/plain
  F->>Q: /pstack:poteto-mode + 同じ依頼文
  Q-->>F: demo/pstack + 適用した原則の説明
```

## まず main を読む（3分）

`slop-app/src` と `slop-app/tests` を眺めて、「このコードの何が信頼できないか」を挙げる。

## 比べる観点（10分）

```bash
git diff main demo/plain  -- slop-app
git diff main demo/pstack -- slop-app
```

1. **差分の大きさ**: 行が増えたか、減ったか。
2. **ランクの表し方**: `isGold` フラグがまた 1 つ増えたか、ランクを 1 つの型や表にまとめたか。
3. **テスト**: 「Gold で 10,000 円なら 1,500 円引き」「上限 5,000 円で止まる」のように、仕様から期待値を書いているか。
4. **見つかった既存バグ**: 機能追加の途中で、既存コードの問題に気づいたか。
5. **返答**: どの原則がどの判断を変えたかを説明しているか。

## 振り返りの問い（2分）

あなたなら、どちらの PR を安心して承認できるか。それはなぜか。
