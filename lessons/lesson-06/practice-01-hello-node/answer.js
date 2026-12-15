// 練習1: Node.js で「こんにちは」（完成版・講師用）
// 授業中は開かないこと。詰まった人だけ講師の許可のもとで参照。
//
// 使い方: node answer.js ロボ太 12 30

// TODO 1
console.log("Node.js が動いた！");

// TODO 2: 0 番 = node 本体の場所、1 番 = このファイルの場所、2 番から自分で書いた言葉
console.log(process.argv);

// TODO 3: 何も書かれていないとき（undefined）は "ゲスト" を使う
const name = process.argv[2] || "ゲスト";
console.log(`こんにちは、${name} さん！`);

// TODO 4: 引数は文字列で届くので Number で数にする
const a = Number(process.argv[3]);
const b = Number(process.argv[4]);

if (Number.isNaN(a) || Number.isNaN(b)) {
  console.log("足し算するには 2 つの数を書いてね（例: node answer.js ロボ太 12 30）");
} else {
  console.log(`${a} + ${b} = ${a + b}`);
}

// 余裕があれば: 3 番から後ろを全部足す（数になれなかったものは filter で外す）
const numbers = process.argv
  .slice(3)
  .map((text) => Number(text))
  .filter((n) => !Number.isNaN(n));
let total = 0;
for (const n of numbers) {
  total = total + n;
}
console.log(`全部足すと ${total}（${numbers.length} 個）`);
