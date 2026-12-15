// ui.js — 画面担当。渡された値を映すだけ。計算も通信もしない。

const statusLabel = document.getElementById("status");
const temperatureLabel = document.getElementById("temperature");
const windLabel = document.getElementById("wind");
const timeLabel = document.getElementById("time");

// ここは最初から書いてある: カードの 3 か所をまとめて書き換える
function setCard(temperature, wind, time) {
  temperatureLabel.innerText = temperature;
  windLabel.innerText = wind;
  timeLabel.innerText = time;
}

// TODO 3-1: 状態①「読み込み中」
//           ① statusLabel から "error" の名札（class）を外す   statusLabel.classList.remove("error");
//           ② statusLabel に「名古屋の天気を問い合わせ中…」と出す（名古屋のところは cityName）
//           ③ setCard("…", "…", "…") でカードを「…」にする
export function showLoading(cityName) {
  // ここを書く
}

// TODO 3-2: 状態②「成功」
//           ① "error" の名札を外す
//           ② statusLabel に「名古屋の今の天気」と出す
//           ③ setCard に weather.temperature / weather.wind / weather.time を渡す
export function showWeather(cityName, weather) {
  // ここを書く
}

// TODO 3-3: 状態③「失敗」
//           ① statusLabel に "error" の名札を付ける   statusLabel.classList.add("error");
//           ② statusLabel に「取得できませんでした（理由）」と出す（理由は message）
//           ③ setCard("--", "--", "--") でカードを消す（前の都市の気温が残らないように）
export function showError(message) {
  // ここを書く
}
