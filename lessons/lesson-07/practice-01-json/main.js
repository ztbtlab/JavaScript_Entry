// 練習1: JSON を fetch して表にする
// ゴール: 「データを読み込む」を押すと、sensor-data.json の中身が表に並ぶ
//
// 今日の 3 ステップ:
//   ① fetch で取りに行く        const response = await fetch("./sensor-data.json");
//   ② JSON として読み取る       const records = await response.json();
//   ③ 画面に出す                 showTable(records);
//
// 進め方:
//  1) TODO 1 で、1 行分のデータを <tr> の HTML 文字列にする関数を完成させる
//  2) TODO 2 で、配列を表に並べる showTable を完成させる
//  3) TODO 3 で、fetch して showTable を呼ぶ loadData を完成させる
//  4) TODO 4 で、ボタンを押したら loadData を呼ぶ
//
// ヒント:
//  - fetch は「時間がかかる仕事」。前に await を付けて「届くまで待つ」
//  - await を使う関数には、頭に async を付ける（async function loadData() { ... }）
//  - 中身が分からなくなったら console.log(records) で見る。records[0].temperature_c で 1 件目の温度
//  - 何も出ないときは、まずアドレス欄が http://127.0.0.1:... か確かめる（file:// だと失敗する）

// ここは最初から書いてある（触らなくてよい）--------------------

const loadButton = document.getElementById("loadButton"); // 読み込みボタン
const statusLabel = document.getElementById("status"); // 件数などを映す場所
const tableBody = document.getElementById("tableBody"); // 表の中身（<tbody>）

// ここから自分で書く ------------------------------------------

// TODO 1: 1 件分のデータ（record）を、表の 1 行（<tr>...</tr>）の文字列にして返す
//         record は { time_s: 0, temperature_c: 22.4, light: 512 } のような形
//         テンプレート文字列（バッククォート ` と ${ }）を使うと楽
function toRow(record) {
  // return `<tr><td>${record.time_s}</td> ... </tr>`; のように書く
}

// TODO 2: records（配列）を表に並べる
//         ① records.map(toRow) で <tr> の文字列の配列を作る（第3回の map）
//         ② .join("") でつないで 1 本の文字列にする
//         ③ tableBody.innerHTML に入れる（= で入れるので、2 回押しても増えない）
function showTable(records) {
  // ここを書く
}

// TODO 3: fetch で sensor-data.json を取ってきて、表に出す
//         ① statusLabel に「読み込み中…」と出す
//         ② const response = await fetch("./sensor-data.json");
//         ③ const records = await response.json();
//         ④ showTable(records) を呼ぶ
//         ⑤ statusLabel に「15 件読み込みました」と出す（15 は records.length で数える）
async function loadData() {
  // ここを書く
}

// TODO 4: loadButton がクリックされたら loadData() を呼ぶ
// ここを書く

// ----- 余裕があれば拡張してみよう -----
// ・表の下に「平均温度」を出す（reduce か for で合計して records.length で割る）
// ・明るさが 700 以上の行だけ表に出す（第3回の filter）
// ・sensor-data.json に 1 行足して、表が 16 行になるか確かめる（カンマ , の位置に注意）
