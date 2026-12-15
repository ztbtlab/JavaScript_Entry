// main.js — 司令塔。選ばれた都市を受け取って、通信担当（api.js）と画面担当（ui.js）をつなぐ。
//
// 進め方（この順が楽）:
//  1) api.js の TODO 1・2
//  2) ui.js の TODO 3-1〜3-3
//  3) このファイルの TODO 4〜6
//  ※ 1 つ書くたびに Live Server で開いて、Console にエラーが出ていないか確かめる

import { cities } from "./cities.js";
// TODO 4: api.js から fetchWeather を、ui.js から showLoading / showWeather / showError を import する
//         波カッコ { }・ ./ ・ .js の 3 つを忘れずに（第5回）

const citySelect = document.getElementById("citySelect");

// TODO 5: 都市のキー（"nagoya" など）を受け取って、天気を出す
//         ① const city = cities[cityKey];   ← cities.js の中から 1 都市を取り出す
//         ② showLoading(city.name);          ← 状態①
//         ③ try { ... } の中で
//              const weather = await fetchWeather(city);
//              showWeather(city.name, weather);   ← 状態②
//         ④ catch (error) { ... } の中で
//              showError(error.message);          ← 状態③
async function loadCity(cityKey) {
  // ここを書く
}

// TODO 6: citySelect が選び直されたら（"change"）、loadCity(citySelect.value) を呼ぶ
// ここを書く

// 開いたときに 1 回、最初に選ばれている都市（名古屋）で読み込む（ここは最初から書いてある）
loadCity(citySelect.value);
