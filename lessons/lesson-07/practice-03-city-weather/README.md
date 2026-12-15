# 練習3: 都市を選んで天気を出す（発展 / 宿題）

**この練習は発展課題＝宿題。** 授業中は練習1・練習2 を先に進め、
早く終わった人だけ着手してよい。全員、家で仕上げて **PR で提出**する。

## 問題

都市を選ぶ `<select>` で、選んだ都市の今の天気を出す小さなアプリを作る。
練習2 との違いは 2 つ。

1. **失敗に備える。** インターネットの向こうとのやりとりは、いつも成功するとは限らない。
   「読み込み中」「成功」「失敗」の **3 つの状態** を、どれも画面に正しく出す（第4回の「状態」）。
2. **ファイルを役割で分ける。** 第5回と同じ考え方で 4 つのファイルに分けてある。

| ファイル | 担当 | 状態 |
|----------|------|------|
| `cities.js` | **データ**。都市の名前と緯度・経度 | 完成済み（触らなくてよい） |
| `api.js` | **通信担当**。URL を作って `fetch` し、使いやすい形で返す。`document` を書かない | 穴あき（TODO 1・2） |
| `ui.js` | **画面担当**。3 つの状態を画面に出す | 穴あき（TODO 3-1〜3-3） |
| `main.js` | **司令塔**。都市を受け取り、`try` / `catch` で成功と失敗を振り分ける | 穴あき（TODO 4〜6） |
| `index.html` | 画面の骨組み。`<script type="module">` 付き | 完成済み |
| `style.css` | 見た目。失敗のときの赤い表示（`.status.error`）も用意済み | 触らなくてよい |

**完成条件**（4 つとも）:

1. 開いたとき、名古屋の天気が出る
2. 都市を選び直すと、「問い合わせ中…」が出てから、その都市の天気に変わる
3. 「（練習用）わざと失敗する」を選ぶと、**赤い**「取得できませんでした（…）」が出て、カードが `--` に戻る
4. 失敗のあとで別の都市を選ぶと、赤い表示が消えて普通に出る

## 動かし方

VS Code で `index.html` を右クリック → **Open with Live Server**（`import` を使うのでダブルクリックでは動かない）。

## 今日の言葉: 失敗には 2 種類ある

| 失敗の種類 | 例 | `fetch` はどうなる？ | どう気づく？ |
|------------|----|---------------------|--------------|
| **返事が来ない** | Wi-Fi が切れている、URL のサーバー名を打ち間違えた | `fetch` 自体がエラーを投げる | `catch` に飛んでくる |
| **返事は来たが「失敗の返事」** | 緯度が 999 で「頼み方がおかしい（400）」 | **エラーにならない**（返事は返事なので） | `response.ok` が `false` になる。自分で調べて `throw` する |

```js
try {
  const weather = await fetchWeather(city); // ここで throw されたら…
  showWeather(city.name, weather);          // ← この行は飛ばされて
} catch (error) {
  showError(error.message);                 // ← すぐここに来る
}
```

- **`throw`（スロー）= 投げる。**「もう続けられない」と知らせる。
- **`try` / `catch`（トライ / キャッチ）= 試して、投げられたら受け止める。**
- `api.js` は **投げるだけ**、受け止めて画面に出すのは `main.js`。分け方は第5回と同じ。

## 進め方（この順が楽）

1. **`api.js` の TODO 1** `buildWeatherUrl(city)` — 練習2 の URL の数字を `city.latitude` などに差し替える
2. **`api.js` の TODO 2** `fetchWeather(city)` — `fetch` → `response.ok` を調べる → `json()` → 形を整えて `return`
3. **`ui.js` の TODO 3-1〜3-3** — 3 つの状態の表示
4. **`main.js` の TODO 4** `import` を書く
5. **`main.js` の TODO 5** `loadCity` — `try` / `catch` で振り分け
6. **`main.js` の TODO 6** `<select>` の `"change"` で `loadCity` を呼ぶ
7. 最後に「わざと失敗する」を選んで、赤い表示が出るか確かめる

> 1 つ書くたびに Live Server で確かめる。`api.js` を書いた時点で、
> Console に `const m = await import("./api.js"); m.buildWeatherUrl({ latitude: 1, longitude: 2 });`
> と打つと、URL ができているか確かめられる（できなくても問題ない）。

## ヒント

1. `cities` は **オブジェクト**。`cities["nagoya"]` や `cities[cityKey]` で 1 都市が取り出せる。
   `<option value="nagoya">` の `value` が、そのままキーとして使われる。
2. `response.ok` は、返事が成功（200 番台）なら `true`、それ以外なら `false`。
   `if (!response.ok) { ... }` の `!` は「〜でない」。
3. `throw new Error("理由")` で投げたものは、`catch (error)` の `error` に入る。理由は `error.message`。
4. `<select>` が選び直されたときのイベントは `"click"` ではなく **`"change"`**。選ばれている値は `citySelect.value`。
5. 名札（class）の付け外しは第4回のトグルと同じ。`classList.add("error")` / `classList.remove("error")`。
6. 失敗のあと別の都市を選んでも赤いままなら、`showLoading` か `showWeather` で `"error"` を外し忘れている。

> 答えそのものは書いていない。詰まったら、まず生徒用ノートの「5. 失敗に備える」を読み返すこと。

## チェックポイント

- [ ] **動作**: 開いたとき名古屋の天気が出る
- [ ] **動作**: 選び直すと、その都市の天気に変わる
- [ ] **動作**: 「わざと失敗する」で赤い表示が出て、カードが `--` になる
- [ ] **動作**: 失敗のあと別の都市を選ぶと、赤い表示が消える
- [ ] **分け方**: `api.js` に `document` が 1 回も出てこない
- [ ] **分け方**: `try` / `catch` は `main.js` にある（`api.js` は `throw` するだけ）
- [ ] **観察**: Network タブで、わざと失敗したときの状態が `400` になっているのを見た

## 提出方法（第5回と同じ手順）

```bash
git switch main
git pull
git switch -c feature/lesson-07-03-city-weather-xx
git add .
git commit -m "#XX 都市を選んで天気を出せるようにした"
git push -u origin feature/lesson-07-03-city-weather-xx
```

GitHub で PR を作り、説明に Issue 番号と「どんな失敗を試したか」を 1〜2 行書く。

## 模範解答について

`answer/` フォルダに完成形（`cities.js` / `api.js` / `ui.js` / `main.js` / `index.html`）が入っている。
**まず自分で作ってみること。** 詰まったときだけ開く。
`answer/index.html` を Live Server で開けば、完成形の動きを確認できる。

## 余裕があれば（発展）

- **好きな都市を足す**: `cities.js` と `index.html` の `<option>` の **両方**に 1 都市足す（キーをそろえる）
- **読み込み中は選べなくする**: `citySelect.disabled = true;` にして、終わったら `false` に戻す
  （連打したとき、古い返事があとから届いて画面がずれるのを防ぐ）
- **「最終更新」を出す**: 成功したときの時刻を `new Date().toLocaleTimeString()` で出す
- **Wi-Fi を切って試す**: パソコンのネットを切って都市を選ぶと、どんなメッセージになるか見る
  （`Failed to fetch` ＝「返事が来ない」ほうの失敗）

## 用語メモ

- **状態（第4回）**: いまどうなっているか。今日は「読み込み中」「成功」「失敗」の 3 つ。
- **`throw`（スロー）**: エラーを投げる。そこで関数の続きは止まる。
- **`try` / `catch`（トライ / キャッチ）**: 試して、投げられたら受け止める。
- **`response.ok`**: 返事が成功の返事かどうか（`true` / `false`）。
- **ステータスコード**: `200` 成功、`400` 頼み方がおかしい、`404` 見つからない、`500` サーバーの中で失敗。
