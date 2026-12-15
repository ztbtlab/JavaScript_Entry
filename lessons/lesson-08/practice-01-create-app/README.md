# 練習1: Next.js のアプリを作って動かす

## 問題

`npx create-next-app` で **自分の Next.js アプリ** を作り、`npm run dev` でブラウザに表示する。
表示できたら、トップページのファイル **`app/page.js` を自分の文章に書き換えて**、
**保存しただけでブラウザが自動で変わる**ことを確かめる。

| やること | 使うもの |
|----------|----------|
| アプリを作る | `npx create-next-app@latest my-app-xx ...`（コマンドは下にある） |
| 動かす | `npm run dev` → ブラウザで `http://localhost:3000` |
| 書き換える | `app/page.js`（トップページ）と `app/layout.js` の `title` |
| 止める | ターミナルで `Ctrl + C` |

**完成条件**: `http://localhost:3000` に、自分で書いた見出しと文章が出ている。

> `xx` は**講師が配る自分の記号**（第5回と同じもの）。**小文字の英字と数字だけ**で書く
> （大文字が入ると create-next-app がエラーにする）。

## 動かし方（⚠️ 今日は Live Server を使わない）

### ① 準備: Node.js の版を確かめる

VS Code のターミナル（メニューの「ターミナル」→「新しいターミナル」）で:

```bash
node -v
```

**`v20.9.0` 以上**ならOK（`v22.x.x` や `v24.x.x` も OK）。
`v18` などの古い版や「コマンドが見つからない」と出たら、講師を呼ぶ。

### ② この練習のフォルダに移動して、アプリを作る

```bash
cd lessons/lesson-08/practice-01-create-app
npx create-next-app@latest my-app-xx --js --app --no-tailwind --no-src-dir --no-eslint --no-react-compiler --import-alias "@/*" --use-npm --no-agents-md --disable-git --yes
```

- 長いので、**このページからコピーして貼り付ける**（`xx` だけ自分の記号に直す）。
- 初めてのときは `Need to install the following packages: create-next-app ... Ok to proceed? (y)` と聞かれる。`y` を押して Enter。
- 部品のダウンロードに 1〜2 分かかる。`Success! Created my-app-xx` と出たら完成。

<details>
<summary>コマンドの後ろの「--なんとか」は何？（読まなくても進められる）</summary>

create-next-app は、本当はいくつも質問してくる。`--` の付いた部分は、その質問への答えを先に書いておくもの。

| 書いたもの | 意味 |
|------------|------|
| `--js` | TypeScript ではなく、いつもの JavaScript で作る |
| `--app` | App Router（`app` フォルダ方式）で作る |
| `--no-tailwind` | Tailwind（見た目用の道具）は入れない |
| `--no-src-dir` | `src` フォルダを作らず、`app` を一番上に置く |
| `--no-eslint` | ESLint（書き方チェックの道具）は今日は入れない |
| `--no-react-compiler` | React Compiler（高速化の道具）は入れない |
| `--import-alias "@/*"` | ファイルを借りるときの近道の書き方（今日は使わない） |
| `--use-npm` | 部品のダウンロードに npm を使う |
| `--no-agents-md` | AI 向けの説明ファイルは作らない（AI は第9回から） |
| `--disable-git` | このリポジトリの中に作るので、新しい Git は作らない |
| `--yes` | ほかに聞かれたら、おすすめの答えで進める |

</details>

### ③ 開発サーバーを起動する

```bash
cd my-app-xx
npm run dev
```

`Local: http://localhost:3000` と出たら、ブラウザでそのアドレスを開く（Ctrl + クリックでも開ける）。
Next.js の最初の画面（黒いロゴと英語の文章）が出れば成功。

> **ターミナルはこのまま開きっぱなしにする。** サーバーが動いている間だけ、ページが見られる。
> 止めるときは、そのターミナルで `Ctrl + C`。

## 進め方（一気に全部やらない）

1. 上の ①〜③ で、最初の画面を出す
2. VS Code で `my-app-xx/app/page.js` を開く
3. `return (` から `);` の間を、下の「書き換えの見本」をまねして**自分の文章**にする
4. **保存（Ctrl + S）**して、ブラウザを見る（再読み込みしなくても変わる）
5. `app/layout.js` の `title: "Create Next App"` を自分のアプリの名前に変えて、ブラウザのタブの文字が変わるのを見る
6. 最後に `git status` で、`node_modules` が出てこないことを確かめる

### 書き換えの見本（`app/page.js`）

最初は画像やボタンがたくさん書いてある。**全部消して**、こうする:

```js
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>はじめての Next.js</h1>
        <p>page.js を書き換えて保存すると、ブラウザが自動で新しくなる。</p>
        <ul>
          <li>好きなもの: ____</li>
          <li>今日やったこと: ____</li>
        </ul>
      </main>
    </div>
  );
}
```

`____` は自分の言葉で埋める。**名前・学校名は書かない**。

## ヒント

1. **`export default function Home()`** の `export default` は「このファイルの主役はこの関数」という印。
   Next.js は `app/page.js` の主役を、トップページ（`/`）として表示する。
2. **`return ( ... )` の中は HTML そっくり**。これを JSX（ジェイエスエックス）という。
   JS のファイルの中に、画面の形をそのまま書ける。
3. JSX のルール 1: HTML の `class` は **`className`** と書く（`class` は JS で別の意味があるため）。
4. JSX のルール 2: いちばん外側は **1 つのタグで包む**（上の見本では `<div>` 1 つ）。
5. 保存してもブラウザが変わらないときは、**ターミナルが止まっていないか**（`Ctrl + C` で止めていないか）を見る。
6. 画像を消したので `import Image from "next/image";` の行はいらなくなる。残っていても動くが、使わないので消してよい。

## チェックポイント

- [ ] **準備**: `node -v` が `v20.9.0` 以上
- [ ] **作成**: `practice-01-create-app/my-app-xx/` ができている
- [ ] **起動**: `npm run dev` で `http://localhost:3000` が開ける
- [ ] **書き換え**: 自分の見出しと文章が出ている
- [ ] **自動反映**: 保存しただけで、ブラウザが変わるのを見た
- [ ] **題名**: ブラウザのタブに、自分のアプリの名前が出ている
- [ ] **安全**: `git status` に `node_modules` / `.next` が出てこない

## デバッグのコツ（この順で見る）

1. **ターミナルの場所**: `npm run dev` は `my-app-xx` の中で打つ（`package.json` があるフォルダ）。
   `Could not read package.json` / `ENOENT` と出たら、`cd my-app-xx` を忘れている
2. **ブラウザの赤いエラー画面**: いちばん上の 1 行と、`app/page.js (12:5)` のような**ファイル名と行番号**を読む。
   タグの閉じ忘れ（`<p>` に対して `</p>` が無い）がいちばん多い
3. **`Port 3000 is in use`**: 前に起動したサーバーが残っている。出てきた別の番号（`3001` など）を開けばよい
4. **Windows で `このシステムではスクリプトの実行が無効になっている` と出る**: VS Code のターミナルが PowerShell のとき。
   `npx` を `npx.cmd`、`npm` を `npm.cmd` に変えて打つか、ターミナル右上の「+」の横の ▼ から「Command Prompt」に切りかえる

## 模範解答について

`answer/` フォルダに、create-next-app で作ったあと `app/page.js` と `app/layout.js` を書き換えた完成形が入っている。
**授業中は開かないこと。** 詰まった人だけ講師の許可のもとで参照する。
動かして見るときは、`answer` フォルダの中で `npm install` → `npm run dev`。

> ⚠️ `answer/` フォルダと `answer/*` ブランチは **講師の模範解答置き場** であって、提出先ではない。

## 提出について

第5回と同じく、**自分でブランチを切って PR で提出**する（`xx` は講師が配る自分の記号）。

```bash
git switch -c feature/lesson-08-01-create-app-xx
git status                       # ← node_modules / .next が出てこないことを確認
git add .
git commit -m "#XX Next.js のアプリを作った"
git push -u origin feature/lesson-08-01-create-app-xx
```

GitHub で PR を作り、説明に **Issue 番号** と「どこを書き換えたか」を 1〜2 行書く。

> `node_modules` が `git status` に出てきたら、**add しないで講師を呼ぶ**
> （`my-app-xx` の中の `.gitignore` が消えている可能性がある）。

## 余裕があれば（発展）

- `app/page.module.css` の色や文字の大きさを変えてみる（`.main` の `padding` など）
- `<ul>` の項目を増やして、「Arduino で作ったもの」を 3 つ書く
- `app/globals.css` の `--background` の色を変えてみる（全部のページの背景が変わる）

## 用語メモ

- **フレームワーク**: アプリの骨組み。家で言えば柱と屋根が最初からある状態。自分は部屋の中身を作る。
- **Next.js（ネクスト ジェイエス）**: React（リアクト）という部品の仕組みに、ページや公開の仕組みを足したフレームワーク。
- **`npx`**: npm の部品を「ダウンロードして 1 回だけ実行」するコマンド。
- **開発サーバー**: 自分のパソコンの中だけで動く、確認用の Web サーバー。`npm run dev` で起動する。
- **`localhost:3000`**: 「このパソコンの 3000 番の窓口」という意味のアドレス。自分にしか見えない。
- **JSX**: JS の中に HTML そっくりの書き方で画面の形を書く方法。
- **`node_modules`**: `npm install` で集めた部品置き場。大きいので Git には入れない。
