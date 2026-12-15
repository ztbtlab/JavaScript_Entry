// 練習1: 温度で判定する（完成版）
// 授業中は開かないこと。詰まった人だけ講師の許可のもとで参照。
//
// 使い方: index.html の <script src="main.js"> を <script src="answer.js"> に差し替えると
//        完成した動きになり、Console に「自己チェック」の合否が出る。

// TODO 1: 変わらない値は const、あとで変わる値は let
const sensorName = "温度センサー";
let temperature = 28;
const isMeasuring = true;

// TODO 2: typeof で型を見る
console.log(typeof temperature); // number
console.log(typeof sensorName); // string
console.log(typeof isMeasuring); // boolean

// TODO 3: 上から順に調べて、最初に当てはまったところで return する
//         「28 以上」を先に調べるのがポイント（18 以上を先にすると 28℃ も「ちょうどいい」になる）
function judgeTemperature(temp) {
  if (temp >= 28) {
    return "暑い";
  } else if (temp >= 18) {
    return "ちょうどいい";
  } else {
    return "寒い";
  }
}

// TODO 4: テンプレート文字列で文をつくり、Console と画面の両方に出す
let result = judgeTemperature(temperature);
console.log(`${temperature}℃ は ${result}`);
show(`${temperature}℃ は ${result}`);

// TODO 5: let なので入れ直せる。同じ 3 行をくり返す
//         （くり返しが気になった人は正解。第2回以降の「関数でまとめる」につながる）
temperature = 22;
result = judgeTemperature(temperature);
console.log(`${temperature}℃ は ${result}`);
show(`${temperature}℃ は ${result}`);

temperature = 15;
result = judgeTemperature(temperature);
console.log(`${temperature}℃ は ${result}`);
show(`${temperature}℃ は ${result}`);

temperature = 18;
result = judgeTemperature(temperature);
console.log(`${temperature}℃ は ${result}`);
show(`${temperature}℃ は ${result}`);

temperature = 27.9;
result = judgeTemperature(temperature);
console.log(`${temperature}℃ は ${result}`);
show(`${temperature}℃ は ${result}`);

// TODO 6: === は「型までそろって等しい」
console.log('"28" === 28 →', "28" === 28); // false
console.log('28 === 28 →', 28 === 28); // true

console.log(`${sensorName}: 測定中=${isMeasuring}`);

// ----- 拡張の講師用参考実装 -----
// 35 以上を足すときは「いちばん厳しい条件を先に」書く:
// function judgeTemperature(temp) {
//   if (temp >= 35) {
//     return "危険な暑さ";
//   } else if (temp >= 28) {
//     return "暑い";
//   } ...
// }
// 湿度つき: if (temp >= 28 && humidity >= 70) { return "蒸し暑い"; }

// ----- ここから下は「自己チェック」。期待値とズレていたら赤く知らせる -----
// （生徒の main.js には不要。answer.js が正しいことを Console で確かめるための仕掛け）
function check(label, actual, expected) {
  if (actual === expected) {
    console.log("OK ✓", label, "=", actual);
  } else {
    console.error("NG ✗", label, "= 期待値", expected, "なのに", actual);
  }
}

check("typeof temperature", typeof temperature, "number");
check("typeof sensorName", typeof sensorName, "string");
check("typeof isMeasuring", typeof isMeasuring, "boolean");
check("judgeTemperature(28)", judgeTemperature(28), "暑い");
check("judgeTemperature(30)", judgeTemperature(30), "暑い");
check("judgeTemperature(27.9)", judgeTemperature(27.9), "ちょうどいい");
check("judgeTemperature(18)", judgeTemperature(18), "ちょうどいい");
check("judgeTemperature(17.9)", judgeTemperature(17.9), "寒い");
check("judgeTemperature(-5)", judgeTemperature(-5), "寒い");
check("画面の行数", document.getElementById("log").children.length, 5);

console.log("practice-01-variables: 初期化完了");
