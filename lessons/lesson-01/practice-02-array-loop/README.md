# 練習2: センサー値の配列から合計・平均・最大を求める

## 問題

朝 9 時から 1 時間ごとに測った温度が、**配列** `temperatures` に 8 回分入っている。

```js
const temperatures = [21.5, 23.0, 24.5, 26.0, 27.5, 29.0, 28.5, 23.5];
```

この配列を受け取って、

- **合計** を返す関数 `sum(values)`
- **平均** を返す関数 `average(values)`
- **最大** を返す関数 `max(values)`

を作り、結果を Console と画面（`show(…)`）に出す。

編集するのは `main.js` だけ。

## 完成イメージ（画面）

```
1. データの数: 8
2. 合計: 203.5
3. 平均: 25.4375
4. 最大: 29
```

## Arduino との書き方のちがい

| やりたいこと | Arduino（C++） | JavaScript |
|---|---|---|
| 配列を作る | `float t[8] = {21.5, 23.0, ...};` | `const t = [21.5, 23.0, ...];` |
| 数を知る | 自分で覚えておく（`8`） | `t.length` |
| for | `for (int i = 0; i < 8; i++)` | `for (let i = 0; i < t.length; i++)` |
| 関数の戻り値 | `float sum(float v[], int n) { return ...; }` | `function sum(values) { return ...; }` |

JS の配列は **自分の長さ（`.length`）を知っている**。だから関数に「数」を別に渡さなくてよい。

## ヒント

1. 配列の番号は **0 から** 数える。`temperatures[0]` が 1 つめ、`temperatures[7]` が 8 つめ（最後）。
2. **合計の考え方**: 入れ物 `total` を 0 で用意して、`for` で 1 つずつ足していく。

   ```js
   let total = 0;
   for (let i = 0; i < values.length; i++) {
     total = total + values[i];
   }
   ```

3. **平均** は「合計 ÷ 数」。合計はもう `sum` があるので、**自分で `for` を書き直さず `sum(values)` を呼ぶ**。
4. **最大の考え方**: 1 つめを「とりあえずの最大」にしておき、それより大きいのが来たら入れかえる。
   最初の候補を `0` にすると、全部マイナスのときに間違える（`max([-3, -1, -7])` で試してみよう）。
5. 関数の中で `console.log` しないで、**結果を `return` で返す**。表示は関数の外でする。

> 途中で `console.log(i, values[i], total);` を `for` の中に入れると、1 周ごとの様子が見えて間違いを見つけやすい。

## チェックポイント

- [ ] **動作**: 合計 203.5、平均 25.4375、最大 29 が出る
- [ ] **for**: `values.length` を使っている（`8` と直接書いていない）
- [ ] **関数**: 3 つとも `return` で結果を返している
- [ ] **使い回し**: `average` の中で `sum` を呼んでいる
- [ ] **最大**: 最初の候補を `values[0]` にしている（全部マイナスでも正しく動く）

## よくあるつまずき

- **合計が `NaN`** → `let total;` のように 0 を入れ忘れた。`let total = 0;`
- **合計が `"021.523..."` のような文字のつながり** → 配列に `"21.5"` のように **文字列** で入っていないか確認（`typeof`）
- **最後の値が `undefined`** → `temperatures[temperatures.length]` と書いた。最後の番号は `length - 1`
- **`for` が終わらずブラウザが固まる** → `i++` を書き忘れた。タブを閉じて直す

## 動かし方

VS Code で `index.html` を右クリック → **Open with Live Server**。
`F12`（Mac は `⌘ + Option + I`）で DevTools を開き、**Console タブ** を見ておくこと。

## 余裕があれば（発展）

- 最小を返す `min(values)` を作る（`max` をまねる）
- 28 以上だった回数を数える `countAbove(values, limit)` を作る（`countAbove(temperatures, 28)` が `2` になれば OK）
- 平均を小数第 1 位までにする（ヒント: `数.toFixed(1)`）

## 模範解答について

`answer.js` が講師用の完成版。**授業中は開かないこと。** 詰まった人だけ講師の許可のもとで参照する。
`index.html` の `<script src="main.js">` を `<script src="answer.js">` に差し替えると、
完成した動きと「自己チェック」の結果（`OK ✓` / `NG ✗`）が Console に出る。

## 提出について

練習2 は **授業内で講師に画面と Console を見せて確認** する（GitHub への提出は第2回から）。
講師から案内があった場合は、`answer/lesson-01-02-array-loop` ブランチに commit / push する。
