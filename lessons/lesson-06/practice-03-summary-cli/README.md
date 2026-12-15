# 練習3: センサーログ集計コマンドを作る（発展 / 宿題）

**この練習は発展課題＝宿題。** 授業中は練習1・2 を先に進め、早く終わった人だけ着手してよい。

## 問題

練習2 では「温度」で「`sensor-log.csv`」と決め打ちだった。
これを、**後ろに書いた言葉で中身を切り替えられるコマンド**にする。

```
$ node summary.js sensor-log.csv temperature_c 30
--- sensor-log.csv の temperature_c ---
件数: 20 行
平均: 27.7
最高: 31.1（130 秒）
最低: 24.8（0 秒）
30 以上: 4 回
summary.txt に書き出しました
```

| 引数 | 意味 | 書かなかったとき |
|------|------|------------------|
| `[2]` | 読むファイル | `sensor-log.csv` |
| `[3]` | 集計する列（`temperature_c` / `light` / `time_s`） | `temperature_c` |
| `[4]` | しきい値（この値**以上**の回数を数える） | `30` |

`node summary.js sensor-log.csv light 900` なら、明るさを集計して「900 以上: 4 回」になる。

**完成条件**: 上の 2 つのコマンドが動き、`summary.txt` に同じ結果が書かれる。
ファイル名や列名を間違えたときは、エラーではなく**わかりやすいメッセージ**が出る。

## フォルダの中身

| ファイル | 状態 |
|----------|------|
| `package.json` | 完成済み（`"type": "module"` 入り） |
| `logic.js` | 完成済み（練習2 の計算係。自分の練習2 の `logic.js` に置き換えてもよい） |
| `sensor-log.csv` | 練習2 と同じデータ |
| `summary.js` | **穴あき**。ここを書く |

## 動かし方

```bash
cd lessons/lesson-06/practice-03-summary-cli
node summary.js sensor-log.csv temperature_c 30
```

## 進め方

TODO 1 から順に。**1 つ書いたら必ず動かす**。

## ヒント

1. 引数は練習1 と同じ `process.argv[2]` / `[3]` / `[4]`。しきい値は `Number(...)` で数にする。
2. 「変数に入った名前の列」を取り出すときは **`[ ]` で書く**。
   `r.temperature_c` と `r["temperature_c"]` は同じ意味なので、`r[column]` と書ける。
3. ファイルがあるかは `existsSync(file)`。無ければメッセージを出して `process.exit(1)`。
4. `process.exit(1)` は「失敗で終わった」、`0` は「成功で終わった」という合図。
5. しきい値以上の回数は第3回の `filter`: `values.filter((v) => v >= threshold).length`
6. 行をためておく配列 `lines` を作って、最後に `lines.join("\n")` で 1 つの文字列にすると、
   ターミナルとファイルの両方に同じものを出せる。
7. ファイルに書くのは `writeFileSync("summary.txt", 中身, "utf8")`。同じ名前のファイルは上書きされる。

## チェックポイント

- [ ] `node summary.js sensor-log.csv temperature_c 30` で「30 以上: 4 回」
- [ ] `node summary.js sensor-log.csv light 900` で明るさが集計される
- [ ] 何も書かずに `node summary.js` だけでも、温度・30 で動く
- [ ] `node summary.js nofile.csv` で「見つかりません」と出て終わる
- [ ] `node summary.js sensor-log.csv tempe` で「列が見つかりません」と出て終わる
- [ ] `summary.txt` ができて、ターミナルと同じ内容が入っている
- [ ] 計算は `logic.js`、ファイルの読み書きと表示は `summary.js`（分け方が第5回と同じ）

## 提出方法

```bash
git switch -c feature/lesson-06-03-summary-cli-xx
git add .
git commit -m "#XX センサーログ集計コマンドを作った"
git push -u origin feature/lesson-06-03-summary-cli-xx
```

GitHub で PR を作り、説明に Issue 番号と「どの列・しきい値で試したか」を 2 行くらい書く。

> Arduino で自分が測ったデータを入れる場合も、**場所や個人がわかる情報は書かない**。

## 模範解答について

`answer/` に完成形がある。**まず自分で作ってみること。** 詰まったときだけ開く。

## 余裕があれば（発展）

- 引数が 1 つもないときは「使い方: node summary.js ファイル名 列名 しきい値」と出して終わる
- `package.json` の `"scripts"` にある `npm run summary` を実行してみる。何が起きているか説明できる？
- 「最高が何回あったか」（同じ最高値が 2 回以上）も出す
- 第7回の予習: 結果を `summary.json` として書き出す（`JSON.stringify(オブジェクト, null, 2)`）

## 用語メモ

- **CLI（コマンドラインインターフェース）**: 文字のコマンドで使う道具。今日作るのはまさにこれ。
- **`writeFileSync`**: ファイルに文字列を書き込む関数。
- **`existsSync`**: ファイルがあるかを `true` / `false` で返す関数。
- **`process.exit(数)`**: プログラムをそこで終わらせる。0 は成功、0 以外は失敗の合図。
