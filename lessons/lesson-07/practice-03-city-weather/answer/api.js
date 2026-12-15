// api.js — 通信担当（完成版）。天気サーバーに頼んで、使いやすい形にして返す。
// 画面のことは何も知らない（document を書かない）。第5回の logic.js と同じ考え方。

const BASE_URL = "https://api.open-meteo.com/v1/forecast";

// 都市 → 頼むときの URL。fetch しないので、画面もネットも無くても確かめられる
export function buildWeatherUrl(city) {
  return (
    `${BASE_URL}?latitude=${city.latitude}&longitude=${city.longitude}` +
    "&current=temperature_2m,wind_speed_10m" +
    "&wind_speed_unit=ms" +
    "&timezone=Asia%2FTokyo"
  );
}

// 天気サーバーに頼んで、{ temperature, wind, time } の形にして返す。
// 失敗したら throw で「投げる」。受け止める（catch する）のは main.js の仕事
export async function fetchWeather(city) {
  const response = await fetch(buildWeatherUrl(city));

  // 返事は来たけれど「失敗の返事」だった（400 や 500 など）。fetch はここでは止まらないので自分で調べる
  if (!response.ok) {
    throw new Error(`天気サーバーの返事が ${response.status} でした`);
  }

  const data = await response.json();
  return {
    temperature: `${data.current.temperature_2m} ${data.current_units.temperature_2m}`,
    wind: `${data.current.wind_speed_10m} ${data.current_units.wind_speed_10m}`,
    time: data.current.time,
  };
}
