# 2. pstack を読む（5分）

pstack の原則は 24 個あるが、全部は読まない。
3 のデモで効く 5 つと、全体の入口になる `poteto-mode` だけを読む。

## pstack の構造

```mermaid
flowchart TD
  U["ユーザー: /poteto-mode + ゴール + 確認方法"] --> PM[poteto-mode<br/>入口のスキル]
  PM --> PB["playbook を選ぶ<br/>Feature / Bug fix / Refactoring など 22 種"]
  PM --> PR["principles 24 個<br/>判断の基準"]
  PB --> SK["個別スキル<br/>architect / tdd / unslop / no-comments など"]
  PR -. 返答で「どの原則が何の判断を変えたか」を書かせる .-> OUT[成果物 + 証拠]
  SK --> OUT
```

ポイントは、原則を「名前で呼べる」こと。
「subtract before you add で」と一言言えば、エージェントは読み込み済みのルール全体を適用する。

## 読む原則（各 10〜20 行）

| 原則 | 一言で | 当てはまる Slop の症状 |
|---|---|---|
| [Laziness Protocol](https://github.com/cursor/plugins/blob/eb55343ae3a4756eb49fee9367d1e870992414b4/pstack/skills/principle-laziness-protocol/SKILL.md) | 最小の diff で解く。抽象を足したくなったら疑う | 「将来のため」のアダプター層 |
| [Subtract Before You Add](https://github.com/cursor/plugins/blob/eb55343ae3a4756eb49fee9367d1e870992414b4/pstack/skills/principle-subtract-before-you-add/SKILL.md) | 足す前に消す | 使われていない関数、念のためのガード |
| [Minimize Reader Load](https://github.com/cursor/plugins/blob/eb55343ae3a4756eb49fee9367d1e870992414b4/pstack/skills/principle-minimize-reader-load/SKILL.md) | 読む人がたどる層と、隠れた状態を減らす | 中継するだけのクラス、グローバル変数 |
| [Prove It Works](https://github.com/cursor/plugins/blob/eb55343ae3a4756eb49fee9367d1e870992414b4/pstack/skills/principle-prove-it-works/SKILL.md) | 「コンパイルが通った」は証拠にならない | 何も検証しない緑のテスト |
| [Test Behavior, Not Implementation](https://github.com/cursor/plugins/blob/eb55343ae3a4756eb49fee9367d1e870992414b4/pstack/skills/principle-test-behavior-not-implementation/SKILL.md) | 外から観測できる振る舞いをテストする | private メソッドの spy |

余裕があれば [poteto-mode の SKILL.md](https://github.com/cursor/plugins/blob/eb55343ae3a4756eb49fee9367d1e870992414b4/pstack/skills/poteto-mode/SKILL.md) の "Non-negotiables" も読む。
