# 練習1: 温度で「暑い / ちょうどいい / 寒い」を判定する

## 問題

温度センサーの値を **変数** に入れて、**「暑い / ちょうどいい / 寒い」を判定する関数** を作る。
結果は `console.log` で Console に出し、同じ文を `show(…)` で画面にも出す。

| 温度 | 判定 |
|------|------|
| 28 以上 | `"暑い"` |
| 18 以上（28 未満） | `"ちょうどいい"` |
| それ以外（18 未満） | `"寒い"` |

編集するのは `main.js` だけ。HTML（`index.html`）は触らなくてよい。
`show("文字")` は画面に 1 行出すための関数で、`index.html` に講師が用意してある
（画面を自分で書き換える方法は第2回で習う）。

## 完成イメージ（Console）

```
number
string
boolean
28℃ は 暑い
22℃ は ちょうどいい
15℃ は 寒い
18℃ は ちょうどいい
27.9℃ は ちょうどいい
"28" === 28 → false
28 === 28 → true
```

画面にも「28℃ は 暑い」から「27.9℃ は ちょうどいい」までの 5 行が並ぶ。

## Arduino との書き方のちがい

| やりたいこと | Arduino（C++） | JavaScript |
|---|---|---|
| 変わる数を作る | `int temperature = 28;` | `let temperature = 28;` |
| 変わらない値を作る | `const int LIMIT = 28;` | `const limit = 28;` |
| 文字を作る | `String name = "温度";` | `const name = "温度";` |
| 表示する | `Serial.println(x);` | `console.log(x);` |
| 関数を作る | `String judge(float t) { ... }` | `function judge(t) { ... }` |
| 等しいか比べる | `a == b` | `a === b`（イコール 3 つ） |

JS では **型（int / float / String）を書かない**。値そのものが型を持っていて、`typeof` で調べられる。

## ヒント

1. 変わらない値は `const`、あとで入れ直す値は `let`。迷ったら **まず `const`**、
   入れ直したくなったら `let` に変える。
2. 型を見るのは `console.log(typeof temperature);`。
3. `if` は **上から順に** 調べて、最初に当てはまったところで止まる。
   **28 以上を先に** 調べること（18 以上を先にすると、28℃ も「ちょうどいい」になってしまう）。
4. 関数は **結果を `return` で返すだけ**。表示は関数の外でする。
5. 文の中に変数を入れるときは **バッククォート** `` ` `` で囲んで `${変数}` と書く。

   ```js
   console.log(`${temperature}℃ は ${result}`);
   ```

   （バッククォートは Shift + @ キー。クォート `"` とは別の記号）

## チェックポイント

- [ ] **動作**: Console と画面に 5 つの判定結果が出る
- [ ] **型**: `number` / `string` / `boolean` が Console に出る
- [ ] **const / let**: 入れ直す `temperature` だけ `let`、ほかは `const`
- [ ] **関数**: `judgeTemperature` は `return` で結果を返している（中で `console.log` していない）
- [ ] **境目**: 28 と 18 ちょうどのときも表のとおりに判定される

## よくあるつまずき

- **`Assignment to constant variable.`** → `const` で作った変数に入れ直そうとした合図。入れ直すものは `let`。
- **`undefined℃ は …`** → 変数名のつづり間違い。`temperature` と `temprature` など。
- **`28℃ は undefined`** → 関数の中で `return` を書き忘れている。
- **`${temperature}` がそのまま表示される** → `"` で囲んでいる。バッククォート `` ` `` で囲む。

## 動かし方

VS Code で `index.html` を右クリック → **Open with Live Server**。
ブラウザが開いたら `F12`（Mac は `⌘ + Option + I`）で DevTools を開いて **Console タブ** を見ておくこと。
`main.js` を保存すると、Live Server がページを自動で読み直してくれる。

## 余裕があれば（発展）

- 35 以上なら `"危険な暑さ"` を返すようにする（`if` をどこに足すか、順番に注意）
- 湿度 `humidity` の変数も作って、「28 以上 **かつ** 湿度 70 以上なら `"蒸し暑い"`」にする（「かつ」は `&&`）

## 模範解答について

`answer.js` が講師用の完成版。**授業中は開かないこと。** 詰まった人だけ講師の許可のもとで参照する。
`index.html` の `<script src="main.js">` を `<script src="answer.js">` に差し替えると、
完成した動きと「自己チェック」の結果（`OK ✓` / `NG ✗`）が Console に出る。

## 提出について

練習1 は **授業内で講師に Console を見せて確認** する（GitHub への提出は第2回から）。
講師から案内があった場合は、`answer/lesson-01-01-variables` ブランチに commit / push する。
