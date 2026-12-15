# 練習2: 公開 API で今の気温を取る

## 問題

**Open-Meteo（オープンメテオ）** という天気の API に「名古屋の今の気温と風の速さをください」と頼み、
返ってきた JSON から値を取り出して画面のカードに出す。

**完成条件**: ボタンを押すと、カードに **気温（例: `8.4 °C`）・風の速さ（例: `3.1 m/s`）・観測時刻** が出る。

編集するのは `main.js` だけ。

> Open-Meteo は **登録も API キーもいらない**、学習や個人の利用なら無料で使える天気の API。
> 「API キー」が何かは、生徒用ノートの「4. 秘密は Git に入れない」で扱う。

## 動かし方

VS Code で `index.html` を右クリック → **Open with Live Server**。
インターネットにつながっていないと天気サーバーに届かない。

## 進め方

### 0. まず URL を直接開いてみる（コードを書く前に）

`main.js` の `WEATHER_URL` をつなげた次の URL を、ブラウザのアドレス欄に貼って開く。

```
https://api.open-meteo.com/v1/forecast?latitude=35.18&longitude=136.91&current=temperature_2m,wind_speed_10m&wind_speed_unit=ms&timezone=Asia%2FTokyo
```

画面に JSON の文字がそのまま出るはず。**これが今日 `fetch` で受け取るもの**。
気温の数字がどこに書いてあるか、目で探してみよう。

### URL の読み方

```
https://api.open-meteo.com/v1/forecast ? latitude=35.18 & longitude=136.91 & current=...
└────────── どこに頼むか ──────────┘   └──────── 何を頼むか（クエリ）────────┘
```

- `?` から後ろが **クエリ**（注文の中身）。`名前=値` を `&` でつなぐ。
- `latitude`（緯度）と `longitude`（経度）で場所を決める。
- `current=temperature_2m,wind_speed_10m` で「今の気温と風速がほしい」と頼んでいる。

### 1〜3. コードを書く

1. **TODO 1** `loadWeather()` — `fetch` → `json()` → **`console.log(data)` まで**書いて、一度動かす
2. Console に出た `{...}` の ▶ を開いて、**気温がどこにあるか探す**
3. **TODO 2** `showWeather(data)` — 見つけた場所から 3 つの値を取り出して画面に出す
4. **TODO 3** ボタンのクリックで `loadWeather()` を呼ぶ

## ヒント

1. JSON は **箱の中に箱が入っている**（階層）。`.` で 1 段ずつ入っていく。

   ```js
   data.current.temperature_2m   // data の中の current の中の temperature_2m
   ```

2. 単位（`°C` や `m/s`）は数とは別の箱 `data.current_units` に入っている。
   自分で `"°C"` と書いてもよいが、**API が返す単位を使う**ほうが、設定を変えたときにずれない。
3. 長くなるときは、いったん変数に入れると読みやすい。

   ```js
   const current = data.current;
   ```

4. 画面に `undefined` が出たら、**名前のつづりか階層がちがう**合図。
   `temperature_2m` の `_2m` を落としやすい。Console の JSON と 1 文字ずつ見比べる。
5. **Network タブ**（`F12` → Network）を開いてからボタンを押すと、`forecast?latitude=...` の行が出る。
   クリックして「Response（レスポンス）」を見ると、届いた JSON がそのまま読める。

## チェックポイント

- [ ] **動作**: 気温・風の速さ・観測時刻の 3 つがカードに出る
- [ ] **動作**: 気温と風の速さに単位が付いている
- [ ] **観察**: Console に `data` の中身を出して、気温の場所を自分で見つけた
- [ ] **観察**: Network タブで、天気サーバーとのやりとりの行（状態 `200`）を見た
- [ ] **書き方**: `async` / `await` が付いている

## デバッグのコツ（この順で見る）

1. Console のエラー 1 行目を読む
2. `Failed to fetch` と出たら: インターネットにつながっているか、URL を打ち間違えていないか
   （URL をアドレス欄に貼って JSON が出るか確かめる）
3. `Cannot read properties of undefined` と出たら: `data.○○` の **○○ の名前**がちがう
4. Network タブで状態が `400` なら、URL のクエリの書き方がちがう（`&` や `=` の抜け）

## 提出方法（第5回と同じ手順）

```bash
git switch main
git pull
git switch -c feature/lesson-07-02-weather-api-xx
git add .
git commit -m "#XX 天気 API で今の気温を出した"
git push -u origin feature/lesson-07-02-weather-api-xx
```

GitHub で PR を作り、説明に Issue 番号と「気温はどこに入っていたか」を 1 行書く。

## 模範解答について

`answer.js` に完成形が入っている。**まず Console で自分で探すこと。** 詰まった人だけ講師の許可のもとで参照する。

## 余裕があれば（発展）

- `current=` に `relative_humidity_2m`（湿度）を足して、カードに湿度の行を増やす
- 緯度・経度を、自分の好きな都市（旅行に行きたい場所など）に変える
- 気温が 10 °C 未満なら「寒い！」、25 °C 以上なら「暑い！」と出す（第2回の `if`）

## 用語メモ

- **API（エーピーアイ）**: プログラムから頼むとデータを返してくれる「窓口」。人間用のページではなく、プログラム用。
- **URL**: インターネット上の住所。`https://` + サーバーの名前 + 道のり（パス）+ `?` クエリ。
- **クエリ（query）**: URL の `?` から後ろ。「何がほしいか」を伝える注文票。
- **リクエスト / レスポンス**: ブラウザからの「ください」がリクエスト、サーバーからの返事がレスポンス。
- **ステータスコード**: 返事に付いている 3 桁の番号。`200` は成功、`404` は見つからない、`400` は頼み方がおかしい。
- **緯度・経度**: 地球上の場所を表す 2 つの数。名古屋はだいたい 北緯 35.18 度・東経 136.91 度。
- **天気データのクレジット**: Open-Meteo のデータを使うときは、出どころ（Open-Meteo.com）を画面に書く決まり（CC BY 4.0）。
