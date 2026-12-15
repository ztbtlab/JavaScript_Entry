// 練習2: 公開 API で今の気温を取る（完成版）
// 授業中は開かないこと。詰まった人だけ講師の許可のもとで参照。
//
// 使い方: index.html の <script src="main.js"> を <script src="answer.js"> に差し替えて、
//        Live Server で開く。

const WEATHER_URL =
  "https://api.open-meteo.com/v1/forecast" +
  "?latitude=35.18&longitude=136.91" +
  "&current=temperature_2m,wind_speed_10m" +
  "&wind_speed_unit=ms" +
  "&timezone=Asia%2FTokyo";

const loadButton = document.getElementById("loadButton");
const statusLabel = document.getElementById("status");
const temperatureLabel = document.getElementById("temperature");
const windLabel = document.getElementById("wind");
const timeLabel = document.getElementById("time");

// 届いた JSON の形（一部）:
// {
//   "current_units": { "time": "iso8601", "temperature_2m": "°C", "wind_speed_10m": "m/s", ... },
//   "current": { "time": "2026-12-15T19:00", "temperature_2m": 8.4, "wind_speed_10m": 3.1, ... }
// }
function showWeather(data) {
  const current = data.current; // 今の値が入った箱
  const units = data.current_units; // 単位が入った箱

  temperatureLabel.innerText = `${current.temperature_2m} ${units.temperature_2m}`;
  windLabel.innerText = `${current.wind_speed_10m} ${units.wind_speed_10m}`;
  timeLabel.innerText = current.time;
}

async function loadWeather() {
  statusLabel.innerText = "問い合わせ中…";
  const response = await fetch(WEATHER_URL); // 天気サーバーに頼む
  const data = await response.json(); // 返事を JSON として読む
  console.log(data); // 中身の「地図」を Console に出しておく
  showWeather(data);
  statusLabel.innerText = "取得しました";
}

loadButton.addEventListener("click", () => {
  loadWeather();
});
