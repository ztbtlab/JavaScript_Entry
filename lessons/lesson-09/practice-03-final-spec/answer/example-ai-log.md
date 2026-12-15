# AI 利用ログ（記入例）: 部屋の暑さチェッカー

> 講師の記入例。Next.js で AI によくある間違いを、記録の書き方の見本として載せている。

## 1 回目

### 依頼文（講師に入力してもらった文）

```
example-final-spec.md 全文。最後に「Next.js（App Router）・JavaScript で、app/page.js と
app/about/page.js、components/ReadingCard.js を作ってください。TypeScript は使わないでください」と足した。
```

### 出力の要約

- `app/page.js`、`app/about/page.js`、`components/ReadingCard.js`、`components/Summary.js` が返ってきた。
- トップページは `useState` でしきい値を持ち、カードを `map` で並べている。
- 説明文では「`next/router` の `useRouter` でページ移動できます」と言っていた。

### 自分の指摘

| # | どこが | 何がおかしいか | 仕様のどこと違うか | 確かめ方 |
|---|--------|----------------|--------------------|----------|
| 1 | `app/page.js` の 1 行目 | `"use client"` が無いのに `useState` を使っている。`npm run dev` でエラー | 7. 状態（`useState` を使う） | 動かした（エラー画面の 1 行目を読んだ） |
| 2 | `app/page.js` | `import { useRouter } from "next/router"` を使っている | 4. ページ移動 | Next.js のドキュメントで確認。`app/` フォルダの作り方では `next/router` は使えない（`useRouter` なら `next/navigation`）。ただのページ移動は `next/link` の `Link` で足りる（第8回でやった） |
| 3 | `components/ReadingCard.js` | `temperature > threshold` で警告にしている | 3. 出力「しきい値以上（ちょうども警告）」 | しきい値 30 で 6 件しか出なかった（仕様は 8 件） |
| 4 | `app/page.js` | 頼んでいない「グラフ」を出すために、知らないライブラリを `import` していた | 9. やらないこと「グラフ」 | 仕様と見比べた。`npm install` していないので動かない |

### 修正依頼文（講師にもう一度入力してもらう文）

```
仕様と違うところが 4 つあります。指摘した場所以外は変えないでください。
1.【どこ】app/page.js【違い】useState を使っているのに "use client" がありません【直して】1 行目に "use client" を足してください
2.【どこ】app/page.js【違い】next/router を使っていますが、app フォルダの作り方では使いません【直して】ページ移動は next/link の Link にしてください
3.【どこ】components/ReadingCard.js【違い】仕様は「しきい値以上で警告」なのに > です【直して】>= にしてください
4.【どこ】app/page.js【違い】グラフは「やらないこと」に書きました【直して】グラフと、そのための import を消してください
```

## 2 回目（修正依頼のあと）

### 出力の要約

- 4 つとも直った。`Link` を使ったメニューが `app/layout.js` に移っていた（頼んでいないが、仕様には反していないので OK とした）。

### 直ったか

- [x] 指摘 1〜4 が直った
- [x] 頼んでいないところが変わっていない（`layout.js` の移動は確認して OK とした）

## 取り込んだ部分

| 取り込んだもの | どのファイル | そのまま？ 自分で変えた？ | 説明できる？ |
|----------------|--------------|----------------------------|--------------|
| カードの `map` の部分 | `app/page.js` | 変数名を第3回の書き方にそろえて書き直した | ○ |
| `ReadingCard` の見た目（赤い枠の CSS） | `components/ReadingCard.js` | 色だけ自分で変えた | ○ |
| `useState` でしきい値を持つ部分 | `app/page.js` | ほぼそのまま | △ → 講師に質問して ○ にした |

## 取り込まなかった部分と、その理由

- `Summary` 部品: 数行なので、自分で第4回のやり方で書いた方が説明しやすいから。

## ふり返り

- AI に頼んで速くなったところ: カードを並べる見た目と CSS。
- 自分で考えないといけなかったところ: 境界（以上か、より大きいか）と、「やらないこと」を守らせること。
