// ui.js — 画面担当（完成版）。渡された値を映すだけ。計算も通信もしない。

const statusLabel = document.getElementById("status");
const temperatureLabel = document.getElementById("temperature");
const windLabel = document.getElementById("wind");
const timeLabel = document.getElementById("time");

// カードの 3 か所をまとめて書き換える（ここでしか書き換えない）
function setCard(temperature, wind, time) {
  temperatureLabel.innerText = temperature;
  windLabel.innerText = wind;
  timeLabel.innerText = time;
}

// 状態①: 読み込み中
export function showLoading(cityName) {
  statusLabel.classList.remove("error");
  statusLabel.innerText = `${cityName}の天気を問い合わせ中…`;
  setCard("…", "…", "…");
}

// 状態②: 成功
export function showWeather(cityName, weather) {
  statusLabel.classList.remove("error");
  statusLabel.innerText = `${cityName}の今の天気`;
  setCard(weather.temperature, weather.wind, weather.time);
}

// 状態③: 失敗。前の都市の気温が残っていると勘違いのもとなので、カードも消す
export function showError(message) {
  statusLabel.classList.add("error");
  statusLabel.innerText = `取得できませんでした（${message}）`;
  setCard("--", "--", "--");
}
