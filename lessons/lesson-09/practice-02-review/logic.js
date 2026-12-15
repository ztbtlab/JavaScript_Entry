// logic.js — AI が出したコード（※ 講師が用意した「AI が出したことにした」版）
// ⚠️ このファイルには仕様と合わないところが混ざっている。
//    review-checklist.md を見ながら、どこがおかしいかを探すのが練習2。

// 1 件の記録が警告かどうかを返す
export function isWarning(reading, threshold) {
  // 温度が高すぎるときと、暗すぎるときに警告する
  return reading.temperature_c > threshold || reading.light < 200;
}

// 表に出すための行を作る
export function makeRows(readings, threshold) {
  return readings.map((reading) => {
    return {
      time_s: reading.time_s,
      temperature_c: reading.temperature_c,
      light: reading.light,
      warning: isWarning(reading, threshold),
    };
  });
}

// 警告の件数を数える
export function countWarnings(readings, threshold) {
  const count = readings.filter((reading) => isWarning(reading, threshold)).length;
  document.getElementById("summary").innerText = `${readings.length} 件中 ${count} 件が警告`;
  return count;
}

// いちばん高い温度を返す
export function maxTemperature(readings) {
  let max = readings[0].temperature_c;
  for (let i = 1; i < readings.length; i++) {
    if (readings[i].temperature_c > max) {
      max = readings[i].temperature_c;
    }
  }
  return max;
}

// 温度の平均を返す
export function averageTemperature(readings) {
  const temperatures = readings.map((reading) => reading.temperature_c);
  return Math.average(...temperatures);
}
