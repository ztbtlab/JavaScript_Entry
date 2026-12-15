# 練習1: JSON を fetch して表にする

## 問題

同じフォルダにある `sensor-data.json` は、センサーで測った記録を **JSON（ジェイソン）** という形で保存したもの。
前回（第6回）の CSV と同じ 3 つの列が入っている。

| 名前 | 意味 |
|------|------|
| `time_s` | 測り始めてからの時間（秒） |
| `temperature_c` | 温度（℃） |
| `light` | 明るさ（センサーの値） |

「データを読み込む」ボタンを押したら、このファイルを **`fetch` で取りに行き**、表に並べる。

**完成条件**: ボタンを押すと 15 行の表が出て、上に「15 件読み込みました」と出る。
もう一度押しても 30 行に増えない。

編集するのは `main.js` だけ。

## 動かし方（⚠️ ダブルクリック禁止）

VS Code で `index.html` を右クリック → **Open with Live Server**。
アドレスが `http://127.0.0.1:5500/...` になっていれば OK。

ダブルクリックで開く（アドレスが `file://` で始まる）と、Console にこんなエラーが出て動かない。

```
Fetch API cannot load file:///.../sensor-data.json. URL scheme "file" is not supported.
```

`fetch` は **Web サーバーに「ください」と頼む道具**。`file://` には頼む相手（サーバー）がいないので失敗する。
Live Server は、自分のパソコンの中に小さな Web サーバーを立ててくれる道具。

## 進め方（上から順に）

1. まず `sensor-data.json` を VS Code で開いて、中身を眺める（`[ ]` が配列、`{ }` が 1 件分）
2. **TODO 1** `toRow(record)` — 1 件を `<tr>...</tr>` の文字列にする
3. **TODO 2** `showTable(records)` — `map` と `join` で表に並べる
4. **TODO 3** `loadData()` — `fetch` → `json()` → `showTable` の順に呼ぶ
5. **TODO 4** ボタンのクリックで `loadData()` を呼ぶ

> 一気に全部書かない。TODO 3 の途中で `console.log(records);` を入れて、
> **配列が届いているか先に確かめる**と迷わない。

## ヒント

1. **`fetch` の 2 段階**。届くのは「返事の封筒（`response`）」で、中身を読むのにもう 1 回待つ。

   ```js
   const response = await fetch("./sensor-data.json"); // 封筒が届くまで待つ
   const records = await response.json(); // 封筒を開けて中身を読む
   ```

2. **`await` を使う関数には `async` が要る**。`async function loadData() { ... }` の形は配ってある。
3. **テンプレート文字列**（バッククォート `` ` ``）の中では `${ }` に変数が書ける。

   ```js
   `<td>${record.temperature_c}</td>`
   ```

4. `records.map(toRow)` は「全部の行に `toRow` をかける」（第3回の `map`）。
   できた配列を `.join("")` で 1 本の文字列につなぐ。
5. `tableBody.innerHTML = ...` と **`=` で入れる**から、2 回押しても行は増えない。
   `+=` にすると押すたびに増えてしまう。
6. 件数は `records.length`。「15」と直接書かないこと（データが増えたら合わなくなる）。

## チェックポイント

- [ ] **動作**: ボタンで 15 行の表が出る
- [ ] **動作**: 「15 件読み込みました」と出る（数は `records.length` で数えている）
- [ ] **動作**: 2 回押しても 15 行のまま
- [ ] **書き方**: `loadData` の頭に `async`、`fetch` と `json()` の前に `await` がある
- [ ] **開き方**: Live Server で開いている（アドレスが `http://127.0.0.1:...`）

## デバッグのコツ（この順で見る）

1. **アドレス欄**が `http://127.0.0.1:...` か（`file://` なら Live Server で開き直す）
2. **Console のエラー 1 行目**を読む
3. **Network（ネットワーク）タブ**を開いてからボタンを押す。`sensor-data.json` の行が出て、
   状態が `200` なら取りに行けている。`404` ならファイル名かフォルダの場所がちがう
4. 表に `[object Promise]` が出たら、`await` の付け忘れ

## 提出方法（第5回と同じ手順）

`xx` は **講師が配る自分の記号** に置き換える。`#XX` はこの練習の Issue 番号。

```bash
git switch main                                 # ① いったん main に戻る
git pull                                        # ② 最新にする
git switch -c feature/lesson-07-01-json-xx      # ③ 自分の枝を作って移動
git add .
git commit -m "#XX JSON を fetch して表にした"
git push -u origin feature/lesson-07-01-json-xx
```

そのあと GitHub で **Pull Request を作る**（取り込み先が `main` か確認）。
説明に Issue 番号と、「どこで迷ったか」を 1〜2 行書く。

## 模範解答について

`answer.js` に完成形が入っている。**授業中は開かないこと。** 詰まった人だけ講師の許可のもとで参照する。
`index.html` の `<script src="main.js">` を `answer.js` に差し替えると完成形の動きを確認できる。

> ⚠️ `answer.js` と `answer/*` ブランチは **講師の模範解答置き場** であって、提出先ではない。

## 余裕があれば（発展）

- 表の下に **平均温度** を出す（`for` で合計して `records.length` で割る）
- 明るさが 700 以上の行だけ出すボタンを付ける（第3回の `filter`）
- `sensor-data.json` に 1 行足して、表が 16 行・「16 件」になるか確かめる
  （最後の `}` のあとに `,` を付け忘れると JSON が壊れて、Console に `SyntaxError` が出る）

## 用語メモ

- **JSON（ジェイソン）**: データを文字で書くための決まった形。JS のオブジェクトや配列とそっくり。
  ただし **キーは必ず `"` で囲む**、最後の要素のあとに `,` を付けない、などの決まりがある。
- **`fetch`（フェッチ）**: 「取ってくる」。URL を渡すと、そこにデータをもらいに行く。
- **`await`（アウェイト）**: 「届くまで待つ」。時間がかかる仕事の前に付ける。
- **`async`（エイシンク）**: 「この関数の中で `await` を使います」という印。
- **レスポンス（response）**: サーバーからの返事。`response.json()` で中身を JSON として読む。
