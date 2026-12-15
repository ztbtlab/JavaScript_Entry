# 第6回 生徒用ノート「Node.js 入門（Arduino のログを処理する）」

印刷して配布する前提の 1 枚メモ。授業中に書き込みながら使う。

---

## 1. Node.js って何？

これまでの JS は、**ブラウザの中**で動いていた。`document` で画面をさわり、結果は Console に出していた。

**Node.js（ノード）** を使うと、**ブラウザの外**、つまり自分のパソコンの上で JS を直接動かせる。

| | ブラウザの JS（第2〜5回） | Node.js（今日） |
|---|---|---|
| 動かし方 | `index.html` を Live Server で開く | ターミナルで `node main.js` |
| `console.log` の出る場所 | DevTools の Console | **ターミナル** |
| 得意なこと | 画面・ボタン・入力 | **ファイルの読み書き**・コマンド作り |
| 使えないもの | パソコンのファイルを自由に読む | `document`（画面が無いので） |

> Arduino の類推: Arduino IDE で書いたプログラムは **Arduino の上**で動く。
> 同じように、Node.js で書いた JS は **パソコンの上**で動く。
> 「測る係」が Arduino、「たまったデータを整理する係」がパソコンの JS。

---

## 2. ターミナルの基本 4 つ

VS Code のメニュー **ターミナル → 新しいターミナル** で開く。

| コマンド | 意味 |
|----------|------|
| `node -v` | Node.js が入っているか（版の数字が出れば OK） |
| `cd フォルダ名` | そのフォルダに移動する（`cd ..` で 1 つ上へ） |
| `pwd`（Windows は `cd` だけ） | いまどのフォルダにいるか |
| `node main.js` | `main.js` を Node.js で実行する |

- **↑キー**で前に打ったコマンドを呼び出せる
- **Tab キー**でファイル名の続きを自動で入れてくれる
- 止まらなくなったら **Ctrl + C**

---

## 3. 引数を受け取る `process.argv`

```bash
node main.js ロボ太 12 30
```

```js
console.log(process.argv);
// [ '…/node', '…/main.js', 'ロボ太', '12', '30' ]
//     [0]         [1]         [2]     [3]   [4]

const name = process.argv[2] || "ゲスト"; // 書かれていなければ "ゲスト"
const a = Number(process.argv[3]); // 引数は文字列で届く → Number で数にする
```

- 自分で書いた言葉は **`[2]` から**
- 引数は**全部文字列**。`"12" + "30"` は `"1230"` になってしまう

---

## 4. `npm init` と `package.json`

```bash
npm init -y
```

できた `package.json` は「このフォルダは Node.js のプロジェクトです」という**名札**。
`import` / `export`（第5回）を Node.js で使うために、**1 行足す**。

```json
{
  "name": "practice-02-read-csv",
  "version": "1.0.0",
  "main": "index.js",
  "type": "module",
  ...
}
```

- 最初から `"type": "commonjs"` と書いてあったら、`module` に書き換える
- **npm（エヌピーエム）** は Node.js の部品（パッケージ）を管理する道具。第8回の Next.js でたくさん使う
- 部品を入れると `node_modules` という大きなフォルダができる。これは **Git にのせない**（`.gitignore` に書く）

---

## 5. ファイルを読む・書く（`fs`）

```js
import { readFileSync, writeFileSync } from "node:fs";

const text = readFileSync("sensor-log.csv", "utf8"); // 全部読んで「文字列」で返す
writeFileSync("summary.txt", "書きたい文字", "utf8"); // ファイルに書く（あれば上書き）
```

- `"utf8"` を忘れると文字ではなく `<Buffer …>` になる
- ファイル名は**ターミナルがいまいるフォルダ**から見た場所。見つからないと `ENOENT` エラー

---

## 6. CSV を配列にする（今日の本命）

```
time_s,temperature_c,light     ← 1 行目は見出し
0,24.8,512
10,25.0,530
```

```js
// logic.js — 計算だけ（ファイルを読んだり表示したりしない）
export function parseCsv(text) {
  const lines = text.trim().split("\n"); // ① 行に分ける
  const dataLines = lines.slice(1); //       ② 見出しを飛ばす
  return dataLines.map((line) => { //        ③ 1 行ずつオブジェクトに
    const cells = line.trim().split(",");
    return {
      time_s: Number(cells[0]),
      temperature_c: Number(cells[1]),
      light: Number(cells[2]),
    };
  });
}
```

```js
// main.js — 司令塔
const records = parseCsv(readFileSync("sensor-log.csv", "utf8"));
const temperatures = records.map((r) => r.temperature_c); // 第3回の map
console.log(`平均: ${round1(average(temperatures))} ℃`);
```

| 道具 | 何をする | 何回目に出た？ |
|------|----------|----------------|
| `split(",")` | 文字列を区切りで切って配列にする | 今日 |
| `slice(1)` | 配列の 1 番から後ろを取り出す | 今日 |
| `map` | 配列の全部を変換する | 第3回 |
| `filter` | 条件に合うものだけ残す | 第3回 |
| `export` / `import` | ファイルを分けて部品を貸し借り | 第5回 |

> `r.temperature_c` と `r["temperature_c"]` は同じ意味。
> 列の名前が**変数に入っている**ときは `r[column]` と `[ ]` で書く（練習3）。

---

## 7. よくあるつまずき

| 症状 | 原因と対処 |
|------|------------|
| `node: command not found` | Node.js が入っていない。講師に声をかける |
| `ENOENT: no such file or directory` | ターミナルのいる場所が違う。`cd` で練習のフォルダへ |
| `Cannot use import statement outside a module` / 黄色い `MODULE_TYPELESS_PACKAGE_JSON` 警告 | `package.json` に `"type": "module"` を足す |
| 平均が `NaN` | 数にし忘れ（`Number`）か、空の行を読んでいる（`trim()` を確認） |
| 足し算が `1230` になる | 引数は文字列。`Number(...)` で数にする |
| `document is not defined` | Node.js には画面が無い。`document` はブラウザ専用 |

---

## 8. 今日のまとめ 3 行

1. **Node.js はブラウザの外で JS を動かす道具。`node main.js` で実行し、結果はターミナルに出る。**
2. **`process.argv[2]` からが自分で書いた引数（文字列）。`npm init -y` で名札を作り、`"type": "module"` を足す。**
3. **`readFileSync` で読んで、`split` → `map` で配列に。あとは第3回の道具で集計できる。**

---

## 9. 宿題

- **練習3 `practice-03-summary-cli`（センサーログ集計コマンド）** を家で作り、**PR で提出**する。
  - `node summary.js sensor-log.csv temperature_c 30` と `node summary.js sensor-log.csv light 900` の両方が動けば合格。
  - Arduino を持っている人は、自分で測ったデータを同じ形の CSV にして試してみよう（模擬データのままでもよい）。
    **測った場所や個人がわかる情報は書かない。**
- 提出の手順（第5回と同じ。`xx` は講師が配る自分の記号）:
  1. `git switch -c feature/lesson-06-03-summary-cli-xx`
  2. 作って `git add .` → `git commit -m "#XX センサーログ集計コマンドを作った"` → `git push -u origin feature/lesson-06-03-summary-cli-xx`
  3. GitHub で PR を作り、説明に Issue 番号と「どの列・しきい値で試したか」を書く
- 次回冒頭で「自分のコマンドで何を集計したか」を 1 分で紹介してもらう。

> 次回（第7回）は **Web の仕組みと外部 API**。今日はパソコンの中のファイルを読んだ。次回は `fetch` で**インターネットの向こう**からデータ（JSON）を取ってくる。
