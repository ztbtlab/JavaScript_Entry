// 練習3（発展 / 宿題）: センサーログ集計コマンドを作る
// ゴール: 次のように「ファイル名」「列の名前」「しきい値」を後ろに書いて実行すると、
//         集計結果をターミナルに出し、summary.txt にも書き残すコマンドを作る。
//
//   node summary.js sensor-log.csv temperature_c 30
//
//   --- sensor-log.csv の temperature_c ---
//   件数: 20 行
//   平均: 27.7
//   最高: 31.1（130 秒）
//   最低: 24.8（0 秒）
//   30 以上: 4 回
//   summary.txt に書き出しました
//
// 進め方: TODO を上から 1 つずつ。1 つ書いたら必ず node summary.js ... で動かす。
//
// ヒント:
//  - 引数は process.argv の [2] [3] [4]（練習1）
//  - 読み込み・集計は練習2 と同じ。logic.js は完成済みのものを使ってよい
//  - records[0][column] のように [ ] で書くと、「変数に入った名前の列」を取り出せる
//    （r.temperature_c と r["temperature_c"] は同じ意味）

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { parseCsv, average, max, min, round1 } from "./logic.js";

// TODO 1: 引数を受け取る
//   file      … process.argv[2]（なければ "sensor-log.csv"）
//   column    … process.argv[3]（なければ "temperature_c"）
//   threshold … process.argv[4] を Number にしたもの（なければ 30）
// ここを書く

// TODO 2: ファイルが無いときは、わかりやすいメッセージを出して終わる
//   if (!existsSync(file)) { console.log(`${file} が見つかりません`); process.exit(1); }
//   ・process.exit(1) は「失敗で終わった」という合図。0 なら成功
// ここを書く

// TODO 3: ファイルを読んで records を作り、column の列だけの配列 values を作る
//   ・values = records.map((r) => r[column]);
//   ・存在しない列名（例: tempe）を書かれたら、values は undefined だらけになる。
//     records[0][column] === undefined なら「列が見つかりません」と出して process.exit(1)
// ここを書く

// TODO 4: 平均・最高・最低を求め、最高と最低が「何秒のときか」も探す
//   ・records.find((r) => r[column] === 最高の値) で、その行が取れる
// ここを書く

// TODO 5: threshold 以上の回数を数える（第3回の filter）
//   values.filter((v) => v >= threshold).length
// ここを書く

// TODO 6: 結果を lines という配列に 1 行ずつ入れ、
//         console.log(lines.join("\n")) でターミナルに出す
// ここを書く

// TODO 7: 同じ内容を summary.txt に書き出す
//   writeFileSync("summary.txt", lines.join("\n") + "\n", "utf8");
// ここを書く

// ----- 余裕があれば -----
// ・Arduino で自分が測ったログ（または講師が配る別の CSV）でも動くか試す
// ・package.json の "scripts" に書いてある npm run summary を実行してみる（何が起きている？）
// ・引数が 1 つもないときは「使い方: node summary.js ファイル名 列名 しきい値」と出して終わる
