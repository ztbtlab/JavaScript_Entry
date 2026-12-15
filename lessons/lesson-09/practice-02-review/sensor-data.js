// センサーのログ（サンプルデータ）
// Arduino で 1 分ごとに測った、という想定の 20 件。ここは触らなくてよい。
//
//   time_s        … 測り始めてからの秒数（0, 60, 120, ...）
//   temperature_c … 温度（℃）
//   light         … 明るさ（0〜1023。大きいほど明るい）

export const readings = [
  { time_s: 0, temperature_c: 27.5, light: 820 },
  { time_s: 60, temperature_c: 27.8, light: 790 },
  { time_s: 120, temperature_c: 28.1, light: 760 },
  { time_s: 180, temperature_c: 28.6, light: 700 },
  { time_s: 240, temperature_c: 29.0, light: 650 },
  { time_s: 300, temperature_c: 29.4, light: 600 },
  { time_s: 360, temperature_c: 30.0, light: 580 },
  { time_s: 420, temperature_c: 30.6, light: 610 },
  { time_s: 480, temperature_c: 31.2, light: 640 },
  { time_s: 540, temperature_c: 31.8, light: 660 },
  { time_s: 600, temperature_c: 32.1, light: 690 },
  { time_s: 660, temperature_c: 31.5, light: 640 },
  { time_s: 720, temperature_c: 30.9, light: 520 },
  { time_s: 780, temperature_c: 30.0, light: 430 },
  { time_s: 840, temperature_c: 29.3, light: 350 },
  { time_s: 900, temperature_c: 28.7, light: 260 },
  { time_s: 960, temperature_c: 28.2, light: 180 },
  { time_s: 1020, temperature_c: 27.9, light: 120 },
  { time_s: 1080, temperature_c: 27.6, light: 80 },
  { time_s: 1140, temperature_c: 27.4, light: 60 },
];
