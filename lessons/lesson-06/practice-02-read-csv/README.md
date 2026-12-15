# 練習2: Arduino のログ（CSV）を読んで集計する

## 問題

`sensor-log.csv` は、Arduino で 10 秒ごとに**温度**と**明るさ**を測って書き出したログ（という想定の模擬データ）。

```
time_s,temperature_c,light
0,24.8,512
10,25.0,530
...
```

このファイルを Node.js で読み、温度の **件数・平均・最高・最低** をターミナルに出す。

```
$ node main.js
件数: 20 行
平均: 27.7 ℃
最高: 31.1 ℃
最低: 24.8 ℃
```

ファイルは 2 つに分かれている（第5回と同じ考え方）。

| ファイル | 担当 | 中身 |
|----------|------|------|
| `logic.js` | **計算だけ** | `parseCsv` / `average` / `max` / `min` を `export`。ファイルを読んだり表示したりしない |
| `main.js` | **司令塔** | ファイルを読んで、`logic.js` の関数を呼び、結果を `console.log` する |

## 準備（このフォルダで最初の 1 回だけ）

```bash
cd lessons/lesson-06/practice-02-read-csv
npm init -y
```

`package.json` ができる。これは「このフォルダは Node.js のプロジェクトです」という**名札**。
開いて、`"main": "index.js",` の次の行に **1 行足して保存**する。

```json
  "type": "module",
```

> もし最初から `"type": "commonjs",` という行があったら、その `commonjs` を `module` に書き換える。
> これで `import` / `export`（第5回）が Node.js でも使える。
> 足し忘れると、動いても黄色い警告（`MODULE_TYPELESS_PACKAGE_JSON`）が出る。

## 動かし方

```bash
node main.js
```

## 進め方

1. `main.js` の **TODO 5**: ファイルを読んで、中身をそのまま出す（まずは読めることを確かめる）
2. `logic.js` の **TODO 1** `parseCsv` → `main.js` の **TODO 6** で `records.length` と `records[0]` を出す
3. `logic.js` の **TODO 2〜4** → `main.js` の **TODO 7** で集計を出す

> 1 つ書いたら必ず `node main.js`。**一気に全部書かない**。

## ヒント

1. `readFileSync("sensor-log.csv", "utf8")` は、ファイルを全部読んで**文字列**で返す。
   `"utf8"` を忘れると、文字ではなく `<Buffer 74 69 …>` という数の並びになる。
2. `parseCsv` の手順:
   - `text.trim().split("\n")` で行の配列
   - `.slice(1)` で 1 行目（見出し）を飛ばす
   - `.map((line) => { ... })` で 1 行ずつ `line.trim().split(",")` して、`Number(...)` で数にしてオブジェクトを作る
3. 行の終わりの `.trim()` は、Windows で作った CSV に付いている見えない文字 `\r` を取るため。
4. 温度だけの配列は `records.map((r) => r.temperature_c)`（第3回の `map`）。
5. `max` の最初の「いちばん大きい値」は `values[0]` にする（`0` にすると、全部マイナスのとき困る）。
6. 平均は `round1(...)` で小数 1 けたに丸める（`27.720000000000002` のような表示を防ぐ）。

## チェックポイント

- [ ] `package.json` があり、`"type": "module"` が入っている
- [ ] `node main.js` で CSV の中身が出る（TODO 5）
- [ ] `records.length` が `20`、`records[0]` が `{ time_s: 0, temperature_c: 24.8, light: 512 }`
- [ ] 温度が `"24.8"`（文字）ではなく `24.8`（数）になっている
- [ ] 平均 27.7 / 最高 31.1 / 最低 24.8 が出る
- [ ] `logic.js` に `readFileSync` や `console.log` が出てこない

## デバッグのコツ（この順で見る）

1. **いまいるフォルダ**: `Error: ENOENT: no such file or directory` は「ファイルが見つからない」。
   ターミナルが `practice-02-read-csv` にいるか確かめる（`pwd` / `cd`）
2. **`import` のエラー**: `Cannot use import statement outside a module` なら `"type": "module"` を確認
3. 値が `NaN` になったら、`console.log(cells)` で 1 行を切った結果を見る

## 提出方法

第5回と同じ。`xx` は講師が配る自分の記号。

```bash
git switch -c feature/lesson-06-02-read-csv-xx
git add .
git commit -m "#XX CSV を読んで温度を集計した"
git push -u origin feature/lesson-06-02-read-csv-xx
```

GitHub で PR を作り、説明に Issue 番号（`#XX`）を書く。

## 模範解答について

`answer/` フォルダに完成形（`package.json` / `logic.js` / `main.js`）がある。
**授業中は開かないこと。** `answer` に `cd` して `node main.js` で完成形を確かめられる。

## 余裕があれば（発展）

- 明るさ（`light`）の平均・最高・最低も出す
- 最高温度だった時刻（`time_s`）を出す（`records.find((r) => r.temperature_c === 最高の値)`）
- Arduino で自分が測ったデータを同じ形の CSV にして、読ませてみる

## 用語メモ

- **CSV**: 「,」で区切った表のファイル。Arduino のシリアル出力をそのまま保存するとこの形にしやすい。
- **`npm init`**: `package.json`（プロジェクトの名札）を作るコマンド。
- **`fs`（ファイルシステム）**: Node.js でファイルを読み書きするための部品。`node:fs` から `import` する。
- **`readFileSync`**: ファイルを読み終わるまで待ってから、中身を返す関数。
