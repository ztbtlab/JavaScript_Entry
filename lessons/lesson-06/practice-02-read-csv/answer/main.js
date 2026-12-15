// 練習2（完成版・講師用）
// 使い方: answer フォルダに cd して node main.js

import { readFileSync } from "node:fs";
import { parseCsv, average, max, min, round1 } from "./logic.js";

// TODO 5: ファイルを文字列で読む
const text = readFileSync("sensor-log.csv", "utf8");
console.log(text);

// TODO 6: 文字列 → オブジェクトの配列
const records = parseCsv(text);
console.log(records.length);
console.log(records[0]);

// TODO 7: 温度の列だけ取り出して集計する
const temperatures = records.map((r) => r.temperature_c);
console.log(`件数: ${temperatures.length} 行`);
console.log(`平均: ${round1(average(temperatures))} ℃`);
console.log(`最高: ${max(temperatures)} ℃`);
console.log(`最低: ${min(temperatures)} ℃`);

// 余裕があれば: 明るさと、最高温度の時刻
const lights = records.map((r) => r.light);
console.log(`明るさ 平均 ${round1(average(lights))} / 最高 ${max(lights)} / 最低 ${min(lights)}`);

const hottest = records.find((r) => r.temperature_c === max(temperatures));
console.log(`いちばん暑かったのは ${hottest.time_s} 秒のとき`);
