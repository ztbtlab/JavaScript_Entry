// 練習3（完成版・講師用）
// 使い方: answer フォルダに cd して
//   node summary.js sensor-log.csv temperature_c 30
//   node summary.js sensor-log.csv light 900

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { parseCsv, average, max, min, round1 } from "./logic.js";

// TODO 1: 引数（書かれていなければ決まった値）
const file = process.argv[2] || "sensor-log.csv";
const column = process.argv[3] || "temperature_c";
const threshold = process.argv[4] === undefined ? 30 : Number(process.argv[4]);

// TODO 2: ファイルが無いときは知らせて終わる
if (!existsSync(file)) {
  console.log(`${file} が見つかりません。ファイル名とフォルダを確かめてね`);
  process.exit(1);
}

// TODO 3: 読み込んで、指定の列だけ取り出す
const records = parseCsv(readFileSync(file, "utf8"));
if (records.length === 0 || records[0][column] === undefined) {
  console.log(`${column} という列が見つかりません（time_s / temperature_c / light のどれか）`);
  process.exit(1);
}
const values = records.map((r) => r[column]);

// TODO 4: 集計と、そのときの時刻
const highest = max(values);
const lowest = min(values);
const highestRow = records.find((r) => r[column] === highest);
const lowestRow = records.find((r) => r[column] === lowest);

// TODO 5: しきい値以上の回数
const overCount = values.filter((v) => v >= threshold).length;

// TODO 6: 結果をまとめて出す
const lines = [
  `--- ${file} の ${column} ---`,
  `件数: ${values.length} 行`,
  `平均: ${round1(average(values))}`,
  `最高: ${highest}（${highestRow.time_s} 秒）`,
  `最低: ${lowest}（${lowestRow.time_s} 秒）`,
  `${threshold} 以上: ${overCount} 回`,
];
console.log(lines.join("\n"));

// TODO 7: ファイルにも残す
writeFileSync("summary.txt", lines.join("\n") + "\n", "utf8");
console.log("summary.txt に書き出しました");
