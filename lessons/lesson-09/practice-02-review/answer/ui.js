// ui.js（レビューして直したあと）— 画面だけ。計算や判定はしない

const rowsBody = document.getElementById("rows");
const summaryLabel = document.getElementById("summary");
const statsLabel = document.getElementById("stats");

// 表を描き直す（指摘5: 時刻は「分」で出す）
export function showReadings(rows) {
  rowsBody.innerHTML = "";
  for (const row of rows) {
    const tr = document.createElement("tr");
    if (row.warning) {
      tr.classList.add("warning");
    }
    tr.innerHTML = `
      <td>${row.minutes} 分</td>
      <td>${row.temperature_c.toFixed(1)} ℃</td>
      <td>${row.light}</td>
      <td>${row.warning ? "⚠ 警告" : ""}</td>
    `;
    rowsBody.appendChild(tr);
  }
}

// 指摘3: 件数の表示は画面の仕事なので ui.js に引っ越した
export function showSummary(total, warningCount) {
  summaryLabel.innerText = `${total} 件中 ${warningCount} 件が警告`;
}

// 最高温度と平均温度を出す（小数 1 桁）
export function showStats(max, average) {
  statsLabel.innerText = `最高 ${max.toFixed(1)} ℃ ／ 平均 ${average.toFixed(1)} ℃`;
}
