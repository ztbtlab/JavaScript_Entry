// logic.js — 練習2 で作った計算係（完成済み。自分の練習2 の logic.js に置き換えてもよい）

// CSV の文字列 → 1 行ずつのオブジェクトの配列
export function parseCsv(text) {
  const lines = text.trim().split("\n"); // ① 行に分ける
  const dataLines = lines.slice(1); // ② 1 行目（見出し）を飛ばす

  // ③ 1 行ずつ「,」で切って、数にしてオブジェクトにする
  return dataLines.map((line) => {
    const cells = line.trim().split(","); // trim で Windows の "\r" も取れる
    return {
      time_s: Number(cells[0]),
      temperature_c: Number(cells[1]),
      light: Number(cells[2]),
    };
  });
}

export function average(values) {
  let sum = 0;
  for (const v of values) {
    sum = sum + v;
  }
  return sum / values.length;
}

export function max(values) {
  let biggest = values[0];
  for (const v of values) {
    if (v > biggest) {
      biggest = v;
    }
  }
  return biggest;
}

export function min(values) {
  let smallest = values[0];
  for (const v of values) {
    if (v < smallest) {
      smallest = v;
    }
  }
  return smallest;
}

export function round1(value) {
  return Math.round(value * 10) / 10;
}
