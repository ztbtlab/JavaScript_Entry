// api.js — 通信担当。天気サーバーに頼んで、使いやすい形にして返す。
// ⚠️ 画面のことは何も知らない（document を書かない）。第5回の logic.js と同じ考え方。

const BASE_URL = "https://api.open-meteo.com/v1/forecast";

// TODO 1: 都市 city を受け取って、頼むときの URL を文字列で返す
//         city は { name: "名古屋", latitude: 35.18, longitude: 136.91 } のような形
//         練習2 の WEATHER_URL の「35.18」「136.91」のところを city.latitude / city.longitude に差し替える
//         （テンプレート文字列 `...${city.latitude}...` を使う）
export function buildWeatherUrl(city) {
  // return `${BASE_URL}?latitude=...`;
}

// TODO 2: 天気サーバーに頼んで、{ temperature, wind, time } の形にして返す
//         ① const response = await fetch(buildWeatherUrl(city));
//         ② response.ok が false なら throw new Error(`天気サーバーの返事が ${response.status} でした`);
//         ③ const data = await response.json();
//         ④ return { temperature: "8.4 °C", wind: "3.1 m/s", time: "2026-..." } の形で返す
//            （値は練習2 と同じく data.current と data.current_units から作る）
export async function fetchWeather(city) {
  // ここを書く
}
