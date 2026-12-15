// 練習2: Arduino のログ（CSV）を読んで集計する
// ゴール: node main.js で sensor-log.csv を読み、温度の 件数・平均・最高・最低 をターミナルに出す。
//
// 準備（最初の 1 回だけ。README の「準備」を見ながら）:
//   npm init -y
//   package.json に "type": "module", を 1 行足す（import を使うため）
//
// 動かし方:  node main.js
//
// 進め方:
//  1) TODO 5 → 動かして CSV の中身がそのまま出るか確かめる
//  2) logic.js の TODO 1 → TODO 6 で records を出して確かめる
//  3) logic.js の TODO 2〜4 → main.js の TODO 7 で集計を出す
//
// ヒント:
//  - readFileSync は「ファイルを全部読んで文字列で返す」。2 つめの "utf8" を忘れると文字にならない
//  - 列を取り出すのは第3回の map。records.map((r) => r.temperature_c)

import { readFileSync } from "node:fs";
import { parseCsv, average, max, min, round1 } from "./logic.js";

// TODO 5: sensor-log.csv を読んで text という名前の const に入れ、console.log(text) で中身を出す
//         readFileSync("sensor-log.csv", "utf8")
// ここを書く

// TODO 6: parseCsv(text) の結果を records という名前の const に入れ、
//         records.length（何行あるか）と records[0]（1 行目）を console.log する
// ここを書く

// TODO 7: 温度だけの配列 temperatures を map で作り、次の形で出す
//   件数: 20 行
//   平均: 27.7 ℃
//   最高: 31.1 ℃
//   最低: 24.8 ℃
//   ・平均は round1(...) で小数 1 けたにする
// ここを書く

// ----- 余裕があれば -----
// ・明るさ（light）の平均・最高・最低も出す
// ・最高温度だった時刻（time_s）も出す（ヒント: records.find((r) => r.temperature_c === 最高の値)）
