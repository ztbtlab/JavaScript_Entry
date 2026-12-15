// logic.js（レビューして直したあと）— 計算だけ。document は 1 回も出てこない
// 授業中は開かないこと。レビューで自分が見つけた指摘と見比べるために使う。

// 指摘1・2: 仕様は「温度がしきい値『以上』なら警告」だけ。
//   - > ではなく >=（しきい値ちょうどの 30.0 ℃ も警告）
//   - 明るさ（light）での警告は仕様に無いので消す
export function isWarning(reading, threshold) {
  return reading.temperature_c >= threshold;
}

// 秒を分に直す（計算なので logic.js の仕事）
export function toMinutes(timeS) {
  return timeS / 60;
}

// 指摘5: 仕様は「経過時間（分）」。秒のまま表に出さない
export function makeRows(readings, threshold) {
  return readings.map((reading) => {
    return {
      minutes: toMinutes(reading.time_s),
      temperature_c: reading.temperature_c,
      light: reading.light,
      warning: isWarning(reading, threshold),
    };
  });
}

// 指摘3: 数えて return するだけ。画面に出すのは ui.js の showSummary に任せる
export function countWarnings(readings, threshold) {
  return readings.filter((reading) => isWarning(reading, threshold)).length;
}

// ここは AI の出力のままで正しい（最初の値から始めて、大きいものに入れかえる）
export function maxTemperature(readings) {
  let max = readings[0].temperature_c;
  for (let i = 1; i < readings.length; i++) {
    if (readings[i].temperature_c > max) {
      max = readings[i].temperature_c;
    }
  }
  return max;
}

// 指摘4: Math.average という命令は JavaScript に存在しない（ハルシネーション）。
//   合計を作って、件数で割る
export function averageTemperature(readings) {
  let sum = 0;
  for (const reading of readings) {
    sum = sum + reading.temperature_c;
  }
  return sum / readings.length;
}
