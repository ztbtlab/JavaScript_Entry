# 練習2: ページを 1 枚足して、リンクでつなぐ

**今日の本命。** Next.js では **フォルダとファイルを 1 つ作るだけで、ページが 1 枚増える**。
その仕組みを自分の手で確かめる。

## 問題

`starter/` は、トップページ（`/`）だけがある Next.js のアプリ。ここに

1. **新しいページ `/about`（このサイトについて）を足す**
2. **トップページから `/about` へ行けるリンクを付ける**

| ファイル | 中身 | 状態 |
|----------|------|------|
| `starter/app/page.js` | トップページ（URL は `/`） | 穴あき（TODO 2・3） |
| `starter/app/about/page.js` | 新しいページ（URL は `/about`） | **まだ無い。自分で作る**（TODO 1） |
| `starter/app/layout.js` | 全部のページに共通する枠（上の青い帯と下の一行） | 完成済み。読むだけ |
| `starter/app/globals.css` | 見た目 | 触らなくてよい |

**完成条件**: トップページのリンクを押すと `/about` に移動し、自分で書いた「このサイトについて」が出る。
上の青い帯（`layout.js`）は、どちらのページにも出ている。

## 動かし方

```bash
cd lessons/lesson-08/practice-02-add-page/starter
npm install        # 最初の 1 回だけ（部品を集める。1〜2 分かかる）
npm run dev
```

ブラウザで `http://localhost:3000` を開く。止めるときはターミナルで `Ctrl + C`。

> 練習1 のサーバーが動いたままだと `Port 3000 is in use` と出る。
> 練習1 のターミナルで `Ctrl + C` してから起動し直すか、表示された `3001` などの番号を開く。

## 進め方（この順で。1 つ書くたびにブラウザで確かめる）

1. **まず `http://localhost:3000/about` を開いてみる** → `404`（ページが無い）になるのを見ておく
2. **TODO 1**: VS Code で `starter/app` の中に **`about` フォルダ**を作り、その中に **`page.js`** を作る
   （下の「ページの形」をまねして書く）
3. 保存して、もう一度 `http://localhost:3000/about` を開く → 自分のページが出れば OK
4. **TODO 2**: `starter/app/page.js` で `Link` を借りてくる（`import`）
5. **TODO 3**: トップページの `return` の中に、`/about` へのリンクを置く
6. トップのリンクを押して `/about` に行けることを確かめる

### ページの形（`app/about/page.js` に書くもの）

```js
export default function About() {
  return (
    <>
      <h1>____</h1>
      <p>____</p>
    </>
  );
}
```

- `____` は自分の言葉で埋める（「このサイトについて」「好きなもの」など）。**名前・学校名は書かない**。
- `<>` と `</>` は「名前の無い箱」。いちばん外側を 1 つで包むためだけに使う。

## ヒント

1. **フォルダの名前が、そのまま URL になる。**
   `app/page.js` → `/`、`app/about/page.js` → `/about`、`app/robots/page.js` → `/robots`。
2. **ファイル名は必ず `page.js`。** `about.js` という名前にしてもページにならない（`404` のまま）。
3. `about` フォルダは **`app` フォルダの中** に作る。`starter` の直下に作ると `404` のまま。
4. `Link` は **波カッコなし** で借りる: `import Link from "next/link";`
   （`next/link` の主役（`export default`）だから。第5回の `{ }` 付きの `import` との違いに注意）
5. リンクの書き方は `<Link href="/about">このサイトについて</Link>`。`href` の先頭の `/` を忘れない。
6. `<a href="/about">` でも移動はできるが、ページ全体を読み込み直すので遅い。
   **`Link` はページの中身だけを入れかえるので速い**。Next.js では `Link` を使う。
7. JSX の中のコメントは `{/* ... */}` の形。TODO の目印として残しておいてよい。

## チェックポイント（完成条件）

- [ ] **ページ**: `http://localhost:3000/about` に自分のページが出る
- [ ] **場所**: ファイルが `starter/app/about/page.js` にある（名前は `page.js`）
- [ ] **リンク**: トップのリンクを押すと `/about` に移動する
- [ ] **import**: `import Link from "next/link";` が `page.js` の上の方にある
- [ ] **共通の枠**: 青い帯（`layout.js`）が、どちらのページにも出ている
- [ ] **安全**: ページの文章に名前・学校名が入っていない

## デバッグのコツ（この順で見る）

1. **`404 This page could not be found.`** → フォルダが `app` の中か、ファイル名が `page.js` か
2. **`Link is not defined`** → TODO 2 の `import` を書き忘れている
3. **赤いエラー画面に `Unexpected token`** → タグの閉じ忘れ、または `return (` のカッコの閉じ忘れ
4. **新しいフォルダを作ったのに変わらない** → 保存したか（VS Code のタブに ● が付いていたら未保存）

## 模範解答について

`answer/` フォルダに完成形（`app/page.js` と `app/about/page.js`）が入っている。
**授業中は開かないこと。** 詰まった人だけ講師の許可のもとで参照する。
動かして見るときは、`answer` の中で `npm install` → `npm run dev`。

> ⚠️ `answer/` フォルダと `answer/*` ブランチは **講師の模範解答置き場** であって、提出先ではない。

## 提出について

```bash
git switch -c feature/lesson-08-02-add-page-xx
git status                       # ← node_modules / .next が出てこないことを確認
git add .
git commit -m "#XX about ページを足してリンクでつないだ"
git push -u origin feature/lesson-08-02-add-page-xx
```

GitHub で PR を作り、説明に **Issue 番号** と「どんなページを足したか」を 1〜2 行書く。
`xx` は講師が配る自分の記号。

## 余裕があれば（発展）

- `/about` にも「← トップへ戻る」リンク（`href="/"`）を付ける
- もう 1 枚 `app/robots/page.js` を作って「作ったロボット一覧」のページにし、3 つのページを行き来できるようにする
- `app/layout.js` の青い帯の中に、全部のページへのリンクを並べる（メニューになる。どのページにも出る）

## 用語メモ

- **ルーティング**: 「どの URL で、どのページを出すか」の決まり。Next.js では **フォルダの形がそのまま決まり**になる（App Router）。
- **`page.js`**: そのフォルダの URL で表示されるページ。
- **`layout.js`**: 全部のページを包む共通の枠。`{children}` の場所に各ページの中身が入る。
- **`Link`**: Next.js が用意しているリンクの部品。`<a>` より速く移動できる。
- **`404`**: 「そのページは無い」という意味の番号。
