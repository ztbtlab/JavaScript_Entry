# 第8回 生徒用ノート「Next.js 体験」

印刷して配布する前提の 1 枚メモ。授業中に書き込みながら使う。

---

## 1. フレームワークって何？

これまでは `index.html` / `main.js` / `style.css` を **全部自分で書いて** いた。
大きなアプリになると、「ページを増やす」「速く表示する」「インターネットに公開する」など、
**毎回同じように必要になる仕組み** がたくさん出てくる。

それを最初から用意してくれる **骨組み** が **フレームワーク**。

> 家で言えば、柱と屋根と配線が最初からある状態。自分は **部屋の中身（ページや部品）** を作ればよい。
> Arduino の類推: サーボを動かすのに毎回パルスを手で作らず、`Servo` ライブラリを使うのと同じ。

**Next.js（ネクスト ジェイエス）** は、世界中で使われている Web アプリのフレームワーク。

- 中では **React（リアクト）** という「画面を部品で組み立てる仕組み」が動いている
- **フォルダを作るだけでページが増える**
- 第10回では、今日の作り方で作ったアプリを **インターネットに公開** する

---

## 2. つくり方（3 つのコマンド）

### ① 準備: Node.js の版

```bash
node -v      # v20.9.0 以上なら OK（第6回で入れた Node.js）
```

### ② アプリを作る（create-next-app）

```bash
npx create-next-app@latest my-app-xx --js --app --no-tailwind --no-src-dir --no-eslint --no-react-compiler --import-alias "@/*" --use-npm --no-agents-md --disable-git --yes
```

- `npx` = 「部品をダウンロードして 1 回だけ実行する」コマンド
- `xx` は自分の記号。**小文字の英字と数字だけ**
- 長いので練習1 のページからコピーして使う

### ③ 動かす（開発サーバー）

```bash
cd my-app-xx
npm run dev          # → ブラウザで http://localhost:3000 を開く
```

- `localhost:3000` は「**このパソコンの 3000 番の窓口**」。自分にしか見えない
- **保存すると、ブラウザが自動で新しくなる**（再読み込みしなくてよい）
- 止めるときはターミナルで **`Ctrl + C`**
- 配られた `starter/` を動かすときは、最初の 1 回だけ `npm install`（部品を集める）が要る

### できたフォルダの中身（覚えるのは 3 つ）

```
my-app-xx/
├── app/              ← ★ ここに自分のページを書く
│   ├── layout.js     ← 全部のページの共通の枠
│   └── page.js       ← トップページ（/）
├── public/           ← 画像などを置く場所
├── package.json      ← ★ このアプリの名札と、使う部品の一覧（第6回の npm init と同じ）
└── node_modules/     ← ★ 集めた部品置き場。大きいので Git に入れない
```

---

## 3. `page.js` と JSX

```js
export default function Home() {
  return (
    <main>
      <h1>はじめての Next.js</h1>
      <p>保存すると自動で変わる。</p>
    </main>
  );
}
```

- **`export default`** = 「このファイルの主役はこの関数」という印（第5回の `export` の仲間）
- **`return ( ... )` の中は HTML そっくり**。これを **JSX（ジェイエスエックス）** という

### JSX のルール 3 つ

| ルール | 例 |
|--------|----|
| ① `class` ではなく **`className`** | `<div className="card">` |
| ② いちばん外側は **1 つのタグで包む** | `<main>…</main>` や `<>…</>` |
| ③ JS の値は **波カッコ `{ }` で包む** | `<p>温度: {temperature} ℃</p>` |

---

## 4. ページを足す（今日の本命）

### フォルダの形 = URL の形

```
app/
├── layout.js        ← 共通の枠（どのページにも出る）
├── page.js          ← http://localhost:3000/
└── about/
    └── page.js      ← http://localhost:3000/about
```

- **フォルダを 1 つ作って、その中に `page.js` を置くだけ** でページが 1 枚増える
- ファイル名は **必ず `page.js`**（`about.js` ではページにならない → `404`）

### リンクでつなぐ

```js
import Link from "next/link";          // 波カッコなし（next/link の主役だから）

<Link href="/about">このサイトについて</Link>
```

- `<a>` でも移動できるが、ページ全体を読み込み直すので遅い
- **`Link` はページの中身だけを入れかえるので速い**。Next.js では `Link` を使う

### `layout.js` = 共通の枠

```js
export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>
        <header>わたしのサイト</header>   {/* どのページにも出る */}
        <main>{children}</main>           {/* ここに各ページの中身が入る */}
      </body>
    </html>
  );
}
```

---

## 5. コンポーネントと props（練習3・宿題）

**コンポーネント** = 自分で作るタグ。中身は「JSX を返す関数」。**名前は大文字で始める**。

```js
// components/SensorCard.js（受け取る側）
export default function SensorCard({ time, temperature, light }) {
  return (
    <div className="card">
      <p>{time} 秒</p>
      <p>温度: {temperature} ℃</p>
      <p>明るさ: {light}</p>
    </div>
  );
}
```

```js
// page.js（渡す側）
import SensorCard from "./components/SensorCard";

<SensorCard time={0} temperature={24.1} light={512} />
```

- **props（プロップス）** = タグに書いて渡す値。**第3回の「関数の引数」と同じ**
- 受け取る側は、引数の `{ }` の中に名前を並べる

---

## 6. `map` でカードを並べる（第3回とつながる）

```js
{sensorData.map((row) => (
  <SensorCard
    key={row.time_s}
    time={row.time_s}
    temperature={row.temperature_c}
    light={row.light}
  />
))}
```

- 配列の 1 行（`row`）を、カード 1 枚に **変換** する。第3回の `map` そのもの
- 並べるときは **1 枚ずつ違う `key`** を付ける（出席番号のようなもの）

---

## 7. 提出（第5回と同じ。今日だけの注意 1 つ）

```bash
git switch -c feature/lesson-08-02-add-page-xx
git status           # ← ★ node_modules / .next が出てこないことを確認
git add .
git commit -m "#XX about ページを足した"
git push -u origin feature/lesson-08-02-add-page-xx
```

- **`node_modules` は提出しない。** `npm install` でいつでも作り直せるから
- アプリのフォルダに `.gitignore` があれば、自動で外れる。出てきたら **add しないで講師を呼ぶ**

---

## 8. つまずいたらここを順に確認

| 症状 | 確認すること |
|------|--------------|
| `Could not read package.json` | ターミナルがアプリのフォルダの中か（`cd` し忘れ） |
| `next` が見つからない（command not found / 認識されていません） | `npm install` を済ませたか |
| `404 This page could not be found.` | `app` の中のフォルダか / ファイル名が `page.js` か |
| `Link is not defined` | `import Link from "next/link";` を書いたか |
| 赤いエラー画面 | 1 行目と「ファイル名（行:列）」を読む。タグの閉じ忘れが多い |
| `Port 3000 is in use` | 前のサーバーが残っている。表示された別の番号を開くか、前のターミナルで `Ctrl + C` |
| 保存しても変わらない | サーバーが止まっていないか / VS Code のタブに ● が残っていないか |
| Console に `unique "key" prop` | `map` の中のタグに `key={...}` を付ける |

---

## 9. 今日のまとめ 3 行

1. **フレームワークは骨組み。`npx create-next-app` で作り、`npm run dev` で `localhost:3000` に出す。止めるのは `Ctrl + C`。**
2. **`app/フォルダ名/page.js` を作るとページが増える（フォルダの形 = URL の形）。つなぐのは `Link`。**
3. **コンポーネントは自分で作るタグ。props は引数。`map` で並べるときは `key` を付ける。**

---

## 10. 宿題

- **練習3 `practice-03-sensor-card`（センサーのカードを部品にして並べる）** を家で作り、**PR で提出**する。
  - `SensorCard` を 1 つ作って、**`map` で 8 枚並べる**のが主眼（手で 8 回書かない）。
  - 提出ブランチは `feature/lesson-08-03-sensor-card-xx`（`xx` は自分の記号）。
  - **提出前に `git status` で `node_modules` が入っていないことを確認する。**
- **練習2 が授業内で PR まで行かなかった人**は、先にそちらを出してから練習3 に進む。
- 余裕がある人は、**第10回の最終制作で何を作りたいか**を 1 行メモしておく
  （例: 「Arduino で測った温度を、毎日見られるページ」）。次回、その 1 行を AI への「仕様書」に育てる。

> 次回（第9回）は **AI で加速する**。今日まで「自分の手で書く」を続けてきたのは、AI が書いたコードを **読んで、正しいか判断できる** ようになるため。次回は、日本語で仕様を書き → AI（Claude）に作ってもらい → 読み解いて → 直してもらう、の流れを体験する。
