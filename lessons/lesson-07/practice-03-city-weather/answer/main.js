// main.js — 司令塔（完成版）。選ばれた都市を覚えて、通信担当と画面担当をつなぐ。

import { cities } from "./cities.js";
import { fetchWeather } from "./api.js";
import { showLoading, showWeather, showError } from "./ui.js";

const citySelect = document.getElementById("citySelect");

// 都市のキー（"nagoya" など）を受け取って、読み込み中 → 成功 / 失敗 の順に画面を変える
async function loadCity(cityKey) {
  const city = cities[cityKey];
  showLoading(city.name); // ① 読み込み中

  try {
    const weather = await fetchWeather(city);
    showWeather(city.name, weather); // ② 成功
  } catch (error) {
    // fetchWeather が throw したもの（400 など）も、ネットが切れて fetch 自体が失敗したものも、ここに来る
    console.error(error);
    showError(error.message); // ③ 失敗
  }
}

// 選び直したら、その都市で読み込み直す
citySelect.addEventListener("change", () => {
  loadCity(citySelect.value);
});

// 開いたときに 1 回、最初に選ばれている都市（名古屋）で読み込む
loadCity(citySelect.value);
