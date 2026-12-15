// logic.js — 計算だけ（第5回と同じ決まり: このファイルにファイル読み込みや表示は書かない）
// 文字列を受け取って、配列や数を return するだけの関数を並べる。

// TODO 1: CSV の文字列を、1 行ずつのオブジェクトの配列にする
//   入力の例:  "time_s,temperature_c,light\n0,24.8,512\n10,25.0,530\n"
//   出力の例:  [ { time_s: 0, temperature_c: 24.8, light: 512 },
//                { time_s: 10, temperature_c: 25, light: 530 } ]
//
//   手順:
//   ① text.trim() で最後の改行を取ってから split("\n") で行の配列にする
//   ② 1 行目（見出し）は使わないので slice(1) で 2 行目から取り出す
//   ③ map で 1 行ずつ split(",") して、Number(...) で数にしてオブジェクトを作る
//   ・Windows で作った CSV は行の終わりに "\r" が付いていることがある。
//     1 行ずつ trim() しておくと安心
export function parseCsv(text) {
  // ここを書く
  return [];
}

// TODO 2: 数の配列の平均を返す（第1回・第3回でやった「合計 ÷ 個数」）
//   average([24.8, 25.0, 25.1]) → 24.966...
export function average(values) {
  // ここを書く
}

// TODO 3: 数の配列のいちばん大きい値を返す
//   ・最初の「いちばん大きい」は values[0] にしておく（0 にすると、全部マイナスのとき困る）
export function max(values) {
  // ここを書く
}

// TODO 4: 数の配列のいちばん小さい値を返す（max をまねする）
export function min(values) {
  // ここを書く
}

// 小数点 1 けたに丸める（最初から書いてある。表示をきれいにする係）
//   round1(27.7200001) → 27.7
export function round1(value) {
  return Math.round(value * 10) / 10;
}
