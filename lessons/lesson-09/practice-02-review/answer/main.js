// main.js（レビューして直したあと）— 司令塔。状態（threshold）を持ち、logic.js と ui.js をつなぐ

import { readings } from "../sensor-data.js";
import { makeRows, countWarnings, maxTemperature, averageTemperature } from "./logic.js";
import { showReadings, showSummary, showStats } from "./ui.js";

const thresholdInput = document.getElementById("threshold");
const checkButton = document.getElementById("check");

let threshold = 30; // 状態: いまのしきい値（℃）

function update() {
  const rows = makeRows(readings, threshold);
  showReadings(rows);
  showSummary(readings.length, countWarnings(readings, threshold));
  showStats(maxTemperature(readings), averageTemperature(readings));
}

checkButton.addEventListener("click", () => {
  threshold = Number(thresholdInput.value);
  update();
});

update();
