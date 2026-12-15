// 練習2: センサー値の配列から合計・平均・最大を求める
// ゴール: 配列を for で 1 つずつ見て、合計・平均・最大を返す関数を 3 つ作る
//
// 進め方:
//  1) 配列の長さ（データの数）と、1 つめ・最後の値を取り出してみる
//  2) for で合計を求める関数 sum を作る
//  3) sum を使って平均を求める関数 average を作る
//  4) for と if で最大を求める関数 max を作る
//  5) 3 つの関数を呼んで、結果を Console と画面に出す
//
// ヒント:
//  - 配列の番号は 0 から数える。1 つめは temperatures[0]
//  - データの数は temperatures.length
//  - for の形は Arduino と同じ。ただし int ではなく let を使う
//      for (let i = 0; i < values.length; i++) { ... }
//  - 合計は「入れ物 total を 0 で用意 → 1 つずつ足していく」
//  - 画面に出すのは show("出したい文字")。HTML に用意してある

// ここは最初から書いてある（触らなくてよい）--------------------

// 朝 9 時から 1 時間ごとに測った温度（℃）。8 回分
const temperatures = [21.5, 23.0, 24.5, 26.0, 27.5, 29.0, 28.5, 23.5];

// ここから自分で書く ------------------------------------------

// TODO 1: データの数・1 つめの値・最後の値を Console に出す
//         ・データの数 → temperatures.length
//         ・1 つめ     → temperatures[0]
//         ・最後       → temperatures[temperatures.length - 1]（なぜ -1 なのか考えてみよう）
// ここを書く

// TODO 2: 配列を受け取って、合計を返す関数 sum を完成させる
//         ① let total = 0; で入れ物を用意
//         ② for で values[i] を 1 つずつ total に足す
//         ③ total を return する
function sum(values) {
  // ここを書く
}

// TODO 3: 平均を返す関数 average を完成させる
//         平均 = 合計 ÷ データの数。合計は自分で for を書かずに sum(values) を呼ぶ
function average(values) {
  // ここを書く（1 行で書ける）
}

// TODO 4: 最大を返す関数 max を完成させる
//         ① いちばん大きい候補 biggest を、とりあえず values[0] にしておく
//         ② for で 1 つずつ見て、biggest より大きければ biggest を入れかえる
//         ③ biggest を return する
function max(values) {
  // ここを書く
}

// TODO 5: 3 つの関数を呼んで、結果を Console と画面の両方に出す
//         画面に出す文の例:
//           データの数: 8
//           合計: 203.5
//           平均: 25.4375
//           最大: 29
//         ヒント: show(`合計: ${sum(temperatures)}`);
// ここを書く

// ----- 余裕があれば拡張してみよう -----
// ・最小を返す関数 min を作る（max をまねる）
// ・28 以上だった回数を数える関数 countAbove(values, limit) を作る
//   （countAbove(temperatures, 28) → 2 になれば OK）
// ・平均を小数第 1 位までにする（ヒント: 数.toFixed(1)）
