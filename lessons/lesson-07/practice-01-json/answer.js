// 練習1: JSON を fetch して表にする（完成版）
// 授業中は開かないこと。詰まった人だけ講師の許可のもとで参照。
//
// 使い方: index.html の <script src="main.js"> を <script src="answer.js"> に差し替えて、
//        Live Server で開く。

const loadButton = document.getElementById("loadButton");
const statusLabel = document.getElementById("status");
const tableBody = document.getElementById("tableBody");

// 1 件分 → 表の 1 行。画面に出す形に「変換する」だけの関数（第3回の map 向き）
function toRow(record) {
  return `<tr><td>${record.time_s}</td><td>${record.temperature_c}</td><td>${record.light}</td></tr>`;
}

// 配列 → 表。innerHTML に「=」で入れるので、何回押しても行は増えない
function showTable(records) {
  tableBody.innerHTML = records.map(toRow).join("");
}

// fetch は時間がかかるので await で待つ。await を使う関数には async を付ける
async function loadData() {
  statusLabel.innerText = "読み込み中…";
  const response = await fetch("./sensor-data.json"); // ① 取りに行く
  const records = await response.json(); // ② JSON として読む（文字 → 配列）
  showTable(records); // ③ 画面に出す
  statusLabel.innerText = `${records.length} 件読み込みました`;
}

loadButton.addEventListener("click", () => {
  loadData();
});
