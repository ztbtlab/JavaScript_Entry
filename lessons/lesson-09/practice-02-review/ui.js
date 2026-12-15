// ui.js — AI が出したコード（※ 講師が用意した「AI が出したことにした」版）
// ⚠️ このファイルにも、仕様と合わないところがあるかもしれない。

const rowsBody = document.getElementById("rows");
const statsLabel = document.getElementById("stats");

// 表を描き直す
export function showReadings(rows) {
  rowsBody.innerHTML = "";
  for (const row of rows) {
    const tr = document.createElement("tr");
    if (row.warning) {
      tr.classList.add("warning");
    }
    tr.innerHTML = `
      <td>${row.time_s} 秒</td>
      <td>${row.temperature_c.toFixed(1)} ℃</td>
      <td>${row.light}</td>
      <td>${row.warning ? "⚠ 警告" : ""}</td>
    `;
    rowsBody.appendChild(tr);
  }
}

// 最高温度と平均温度を出す
export function showStats(max, average) {
  statsLabel.innerText = `最高 ${max.toFixed(1)} ℃ ／ 平均 ${average.toFixed(1)} ℃`;
}
