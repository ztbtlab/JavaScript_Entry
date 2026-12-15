// 練習2: 公開 API で今の気温を取る
// ゴール: ボタンを押すと、Open-Meteo（天気の API）から名古屋の今の気温を取ってきて画面に出す
//
// 練習1 との違いは「どこに頼むか」だけ:
//   練習1: fetch("./sensor-data.json")    ← 自分のフォルダのファイル
//   練習2: fetch(WEATHER_URL)             ← インターネットの向こうの天気サーバー
//
// 進め方:
//  0) まず WEATHER_URL をコピーして、ブラウザのアドレス欄に貼って開いてみる（JSON が見える）
//  1) TODO 1 で fetch → json() して、console.log(data) で中身を見る
//  2) Console に出た JSON を開いて、気温がどこに入っているか探す（data.○○.○○）
//  3) TODO 2 で、見つけた場所の値を画面に出す
//  4) TODO 3 で、ボタンを押したら loadWeather を呼ぶ
//
// ヒント:
//  - 中身が分からないうちは画面に出そうとしない。先に console.log(data) で「地図」を見る
//  - data.current.temperature_2m のように、. で 1 段ずつ中に入っていく
//  - 単位は data.current_units の中に入っている

// ここは最初から書いてある（触らなくてよい）--------------------

// 頼むときの URL。? のあとの「名前=値」を & でつないだ部分が「クエリ（注文の中身）」
//   latitude=35.18        緯度（名古屋）
//   longitude=136.91      経度（名古屋）
//   current=...           今の値でほしいもの（気温・風の速さ）
//   wind_speed_unit=ms    風の速さを m/s で
//   timezone=Asia/Tokyo   時刻を日本時間で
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

// ここから自分で書く ------------------------------------------

// TODO 2: 届いた data から 3 つの値を取り出して、画面に出す
//         ① 気温   → temperatureLabel に「8.4 °C」の形で（数と単位のあいだに空白 1 つ）
//         ② 風の速さ → windLabel に「3.1 m/s」の形で
//         ③ 観測時刻 → timeLabel に（"2026-12-15T19:00" のような文字がそのまま入っていて OK）
//         値の場所は、TODO 1 の console.log(data) を見て自分で探す
function showWeather(data) {
  // ここを書く
}

// TODO 1: 天気サーバーに頼んで、届いたら showWeather を呼ぶ
//         ① statusLabel に「問い合わせ中…」と出す
//         ② const response = await fetch(WEATHER_URL);
//         ③ const data = await response.json();
//         ④ console.log(data);   ← まずはここまでで動かして、Console で中身を見る
//         ⑤ showWeather(data) を呼ぶ
//         ⑥ statusLabel に「取得しました」と出す
async function loadWeather() {
  // ここを書く
}

// TODO 3: loadButton がクリックされたら loadWeather() を呼ぶ
// ここを書く

// ----- 余裕があれば拡張してみよう -----
// ・current= に relative_humidity_2m（湿度）を足して、カードに「湿度」の行を増やす
//   （index.html に <p>湿度: <span id="humidity">--</span></p> を足す）
// ・latitude / longitude を自分の好きな都市に変えてみる（地図アプリで緯度・経度を調べる）
// ・気温が 10 °C 未満なら「寒い！」、25 °C 以上なら「暑い！」と statusLabel に出す
