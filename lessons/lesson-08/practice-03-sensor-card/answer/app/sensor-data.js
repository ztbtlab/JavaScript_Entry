// 第6回の CSV と同じ 3 列（time_s,temperature_c,light）のセンサー記録を、JS の配列で書いたもの。
// ここは触らなくてよい（値を自分の Arduino のログに入れかえるのは OK）。
//
// CSV の 1 行 = 1 つのオブジェクト { }。列の名前がそのままキー（名前）になっている。
//   time_s        … 記録を始めてからの秒数
//   temperature_c … 温度（℃）
//   light         … 明るさ（0〜1023。Arduino の analogRead の値）

export const sensorData = [
  { time_s: 0, temperature_c: 24.1, light: 512 },
  { time_s: 10, temperature_c: 24.3, light: 498 },
  { time_s: 20, temperature_c: 25.0, light: 530 },
  { time_s: 30, temperature_c: 26.8, light: 610 },
  { time_s: 40, temperature_c: 28.9, light: 702 },
  { time_s: 50, temperature_c: 30.4, light: 760 },
  { time_s: 60, temperature_c: 29.7, light: 744 },
  { time_s: 70, temperature_c: 27.5, light: 655 },
];
