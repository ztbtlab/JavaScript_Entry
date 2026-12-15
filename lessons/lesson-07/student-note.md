# 第7回 生徒用ノート「Web の仕組みと外部 API」

印刷して配布する前提の 1 枚メモ。授業中に書き込みながら使う。

---

## 1. 今日の地図: だれが何をする？

```
[Arduino]  ──測る──▶  [PC の JS]  ──整理して見せる──▶  [ブラウザの画面]
                          ▲
                          │ fetch（ください）
                          ▼
                   [インターネットの向こうのサーバー]（天気など）
```

- **Arduino は測る**のが得意。**PC 側の JS は、集めて・整理して・見せる**のが得意。
- 前回（第6回）は Node.js で **自分のパソコンのファイル**（CSV）を読んだ。
- 今日は、ブラウザが **サーバーに頼んで** データを受け取る。

### Web はいつも「ください」と「どうぞ」

| 言葉 | 意味 | 例 |
|------|------|----|
| **クライアント** | 頼む側 | ブラウザ、自分の JS |
| **サーバー** | 返す側 | 天気サーバー、Live Server |
| **リクエスト** | 「ください」 | `fetch(URL)` |
| **レスポンス** | 「どうぞ」（返事） | `response` |
| **ステータスコード** | 返事に付く 3 桁の番号 | `200` 成功 / `404` 見つからない / `400` 頼み方がおかしい |

### URL の読み方

```
https://api.open-meteo.com/v1/forecast?latitude=35.18&longitude=136.91
└──────── どこに頼むか ────────┘ └──── 何を頼むか（クエリ）────┘
```

- `?` から後ろが **クエリ**（注文票）。`名前=値` を `&` でつなぐ。

> ページを開くたびに、ブラウザは裏で何十回も「ください」をしている。
> `F12` → **Network タブ** を開いてから再読み込みすると、その 1 回 1 回が見える。

---

## 2. JSON（ジェイソン）= データを文字で書く決まり

```json
[
  { "time_s": 0, "temperature_c": 22.4, "light": 512 },
  { "time_s": 10, "temperature_c": 22.5, "light": 530 }
]
```

- `[ ]` が **配列**、`{ }` が **1 件分（オブジェクト）**。JS とほぼ同じ形。
- JS とのちがい: **キーは必ず `"` で囲む**。**最後の要素のあとに `,` を付けない**。コメントは書けない。
- 前回の CSV と同じ中身を、名前付きで書いたもの。名前があるので **`record.temperature_c` で取り出せる**。

---

## 3. `fetch` と `async` / `await`

```js
async function loadData() {
  const response = await fetch("./sensor-data.json"); // ① 頼んで、返事（封筒）が届くまで待つ
  const records = await response.json();             // ② 封筒を開けて、JSON として読む
  showTable(records);                                 // ③ 画面に出す
}
```

- `fetch` は **時間がかかる仕事**。前に **`await`（届くまで待つ）** を付ける。
- `await` を使う関数には、頭に **`async`** を付ける。
- 待つのは **2 回**（封筒が届くまで・中身を読むまで）。
- ⚠️ **Live Server で開く**。`file://` には頼む相手（サーバー）がいないので `fetch` は失敗する。

### 外の API に頼むのも、書き方は同じ

```js
const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=35.18&...");
const data = await response.json();
console.log(data);                    // ← まず中身の「地図」を見る
data.current.temperature_2m           // ← . で 1 段ずつ中に入る
```

- **API** = プログラムから頼むとデータを返してくれる窓口。
- 知らない JSON は、いきなり画面に出さない。**先に `console.log(data)` で中身を見て、場所を探す**。
- 画面に `undefined` が出たら、名前か階層がちがう合図。

---

## 4. 秘密は Git に入れない（API キー）

多くの API は、使う人を見分けるために **API キー**（合言葉の長い文字列）を求める。
今日の Open-Meteo は **キーなしで使える** API を選んだ。理由は次のとおり。

- **ブラウザの JS に書いたキーは、だれでも見られる**（`F12` でソースが読めるから）。
- このリポジトリは **Public**。一度コミットしたキーは、**消しても履歴に残る**。

キーが要るサービスを使うときの決まり（第8回以降の Next.js で使う）:

```
# .env（秘密を書くファイル。コミットしない）
WEATHER_API_KEY=ここにキー
```

```
# .gitignore（Git に「見なかったことにして」と伝えるファイル）
.env
```

- キーは **`.env`** に書き、`.env` を **`.gitignore`** に入れる。
- キーを使う処理は **サーバー側**（Node.js や Next.js）に置き、ブラウザには結果だけ渡す。
- うっかりコミットしたら、**すぐ講師に言う**（キーを作り直す必要がある）。責めないので隠さないこと。

---

## 5. 失敗に備える（練習3）

インターネットの向こうとのやりとりは、**いつも成功するとは限らない**。通信には 3 つの状態がある。

| 状態 | 画面に出すもの |
|------|----------------|
| 読み込み中 | 「問い合わせ中…」 |
| 成功 | 天気 |
| 失敗 | 赤い「取得できませんでした」（前のデータは消す） |

失敗には 2 種類ある。

| 失敗 | 例 | 気づき方 |
|------|----|----------|
| **返事が来ない** | Wi-Fi が切れている | `fetch` がエラーを投げる → `catch` へ |
| **失敗の返事が来た** | 頼み方がおかしい（`400`） | `response.ok` が `false`。自分で `throw` する |

```js
// 通信担当（api.js）: 投げるだけ
if (!response.ok) {
  throw new Error(`天気サーバーの返事が ${response.status} でした`);
}

// 司令塔（main.js）: 受け止めて画面に出す
try {
  const weather = await fetchWeather(city);
  showWeather(city.name, weather);
} catch (error) {
  showError(error.message);
}
```

---

## 6. 困ったとき（この順で見る）

| 症状 | 原因と対処 |
|------|------------|
| `URL scheme "file" is not supported` | ダブルクリックで開いている。**Live Server で開き直す** |
| 画面に `[object Promise]` | `await` の付け忘れ |
| 画面に `undefined` | `data.○○` の **名前か階層** がちがう。`console.log(data)` と見比べる |
| `Unexpected token` / `SyntaxError`（JSON） | JSON の `,` や `"` の書き間違い |
| Network タブで `404` | ファイル名・フォルダの場所がちがう |
| `Failed to fetch` | ネットにつながっていない、または URL のサーバー名の打ち間違い |
| `await is only valid in async functions` | 関数の頭に `async` を付け忘れている |

---

## 7. 今日のまとめ 3 行

1. **Web は「リクエスト（ください）」と「レスポンス（どうぞ）」。返事には 200 や 404 などの番号が付く。**
2. **`await fetch(URL)` → `await response.json()` の 2 段階で受け取る。知らない JSON は `console.log` で地図を見てから `.` でたどる。**
3. **API キーなどの秘密は `.env` に書いて `.gitignore` に入れる。Public のリポジトリには絶対にコミットしない。**

---

## 8. 宿題

- **練習3 `practice-03-city-weather`（都市を選んで天気を出す）** を家で作り、**PR で提出**する。
  - 「読み込み中・成功・失敗」の 3 つが画面に出るのが主眼。**「わざと失敗する」も必ず試す**。
  - 手順は第5回と同じ。`xx` は講師が配る自分の記号に置き換える。
    1. `git switch main` → `git pull`
    2. `git switch -c feature/lesson-07-03-city-weather-xx`
    3. 作って `git add .` → `git commit -m "#XX 都市を選んで天気を出せるようにした"` → `git push -u origin feature/lesson-07-03-city-weather-xx`
    4. GitHub で PR を作り、説明に Issue 番号と「どんな失敗を試したか」を書く
- **授業内で練習1・2 の PR まで行かなかった人**は、先にそちらを出す。
- 余裕があれば: 自分の好きな都市を `cities.js` と `index.html` に足してみる。

> 次回（第8回）は **Next.js 体験**。今日まで 1 枚ずつ作ってきた HTML と JS を、
> 「ページがたくさんある本物の Web アプリ」の形で作れる道具を使う。今日の `fetch` と、
> API キーを `.env` に隠す話は、そこでもう一度出てくる。
