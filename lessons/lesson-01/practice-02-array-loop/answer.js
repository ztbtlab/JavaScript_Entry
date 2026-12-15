// 練習2: センサー値の合計・平均・最大（完成版）
// 授業中は開かないこと。詰まった人だけ講師の許可のもとで参照。
//
// 使い方: index.html の <script src="main.js"> を <script src="answer.js"> に差し替えると
//        完成した動きになり、Console に「自己チェック」の合否が出る。

// 朝 9 時から 1 時間ごとに測った温度（℃）。8 回分
const temperatures = [21.5, 23.0, 24.5, 26.0, 27.5, 29.0, 28.5, 23.5];

// TODO 1: 番号は 0 から。最後の番号は「数 - 1」
console.log("データの数:", temperatures.length); // 8
console.log("1 つめ:", temperatures[0]); // 21.5
console.log("最後:", temperatures[temperatures.length - 1]); // 23.5

// TODO 2: 入れ物を 0 で用意 → 1 つずつ足す → 返す
function sum(values) {
  let total = 0;
  for (let i = 0; i < values.length; i++) {
    total = total + values[i]; // total += values[i]; でも同じ
  }
  return total;
}

// TODO 3: すでにある関数（sum）を使い回す
function average(values) {
  return sum(values) / values.length;
}

// TODO 4: 1 つめを仮の最大にして、もっと大きいのが来たら入れかえる
function max(values) {
  let biggest = values[0];
  for (let i = 1; i < values.length; i++) {
    if (values[i] > biggest) {
      biggest = values[i];
    }
  }
  return biggest;
}

// TODO 5: Console と画面の両方に出す
console.log(`合計: ${sum(temperatures)}`);
console.log(`平均: ${average(temperatures)}`);
console.log(`最大: ${max(temperatures)}`);

show(`データの数: ${temperatures.length}`);
show(`合計: ${sum(temperatures)}`);
show(`平均: ${average(temperatures)}`);
show(`最大: ${max(temperatures)}`);

// ----- 拡張の講師用参考実装 -----
function min(values) {
  let smallest = values[0];
  for (let i = 1; i < values.length; i++) {
    if (values[i] < smallest) {
      smallest = values[i];
    }
  }
  return smallest;
}

function countAbove(values, limit) {
  let count = 0;
  for (let i = 0; i < values.length; i++) {
    if (values[i] >= limit) {
      count = count + 1;
    }
  }
  return count;
}
// 平均を小数第 1 位まで: average(temperatures).toFixed(1) → "25.4"（文字列になる点に注意）

// ----- ここから下は「自己チェック」。期待値とズレていたら赤く知らせる -----
// （生徒の main.js には不要。answer.js が正しいことを Console で確かめるための仕掛け）
function check(label, actual, expected) {
  if (actual === expected) {
    console.log("OK ✓", label, "=", actual);
  } else {
    console.error("NG ✗", label, "= 期待値", expected, "なのに", actual);
  }
}

check("sum(temperatures)", sum(temperatures), 203.5);
check("average(temperatures)", average(temperatures), 25.4375);
check("max(temperatures)", max(temperatures), 29);
check("sum([1, 2, 3])", sum([1, 2, 3]), 6);
check("max([-3, -1, -7])（全部マイナス）", max([-3, -1, -7]), -1);
check("max([5])（1 つだけ）", max([5]), 5);
check("min(temperatures)", min(temperatures), 21.5);
check("countAbove(temperatures, 28)", countAbove(temperatures, 28), 2);
check("画面の行数", document.getElementById("log").children.length, 4);

console.log("practice-02-array-loop: 初期化完了");
