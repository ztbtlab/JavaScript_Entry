# 第1回 生徒用ノート「JS 構文基礎 + ローカル Git」

印刷して配布する前提の 1 枚メモ。授業中に書き込みながら使う。

---

## 1. 今日そろえる道具

| 道具 | 何をする | 確認のしかた |
|------|----------|--------------|
| **VS Code** | コードを書くエディタ | 起動できる |
| **Live Server**（VS Code の拡張機能） | `index.html` をブラウザで開き、保存のたびに自動で読み直す | `index.html` を右クリック → **Open with Live Server** が出る |
| **ブラウザの DevTools（Console）** | `console.log` の結果とエラーを見る | `F12`（Mac は `⌘ + Option + I`）→ **Console** タブ |
| **Git** | 変更の履歴を残す | ターミナルで `git --version` → 数字が出る |

> VS Code のターミナルは `Ctrl + @`（Mac は `Control + @`）で開く。

---

## 2. Arduino と JavaScript の書き方のちがい

考え方（変数・`if`・`for`・関数）は **Arduino と同じ**。書き方が少しちがうだけ。

| やりたいこと | Arduino（C++） | JavaScript |
|---|---|---|
| 変わる値 | `int count = 0;` | `let count = 0;` |
| 変わらない値 | `const int LIMIT = 28;` | `const limit = 28;` |
| 文字 | `String name = "温度";` | `const name = "温度";` |
| 表示 | `Serial.println(x);` | `console.log(x);` |
| 等しいか | `a == b` | `a === b`（イコール 3 つ） |
| 配列 | `float t[3] = {1.0, 2.0, 3.0};` | `const t = [1.0, 2.0, 3.0];` |
| 配列の数 | 自分で覚えておく | `t.length` |
| for | `for (int i = 0; i < 3; i++)` | `for (let i = 0; i < t.length; i++)` |
| 関数 | `int add(int a, int b) { return a + b; }` | `function add(a, b) { return a + b; }` |

**JS では型（`int` / `float` / `String`）を書かない。** 値そのものが型を持っている。

### `const` と `let` の使い分け

- 入れ直さない値 → **`const`**（迷ったらまずこちら）
- あとで入れ直す値 → **`let`**
- `const` に入れ直すと `Assignment to constant variable.` というエラーになる。

---

## 3. 値の種類（型）と `typeof`

| 種類 | 例 | `typeof` の結果 |
|------|----|-----------------|
| 数値 | `28`, `27.9`, `-5` | `"number"` |
| 文字列 | `"温度センサー"` | `"string"` |
| 真偽値 | `true`, `false` | `"boolean"` |

```js
const temperature = 28;
console.log(typeof temperature); // number
```

### `===` と `==`

- `"28" === 28` → `false`（文字列と数値なので別物）
- **この講座では `===` だけを使う。** `==` は型がちがっても「等しい」にしてしまうことがあり、間違いのもと。

### テンプレート文字列

バッククォート `` ` `` で囲むと、`${ }` の中に変数を入れられる。

```js
const temperature = 28;
console.log(`${temperature}℃ は 暑い`); // 28℃ は 暑い
```

---

## 4. 条件分岐・配列・ループ・関数

### if / else if / else（上から順に調べて、最初に当てはまったところで止まる）

```js
function judgeTemperature(temp) {
  if (temp >= 28) {
    return "暑い";
  } else if (temp >= 18) {
    return "ちょうどいい";
  } else {
    return "寒い";
  }
}
```

> **厳しい条件（28 以上）を先に** 書く。順番を逆にすると 28℃ も「ちょうどいい」になる。

### 配列と for（合計の考え方: 入れ物を 0 で用意 → 1 つずつ足す）

```js
const temperatures = [21.5, 23.0, 24.5];

function sum(values) {
  let total = 0;
  for (let i = 0; i < values.length; i++) {
    total = total + values[i];
  }
  return total;
}

console.log(sum(temperatures)); // 69
```

- 配列の番号は **0 から**。1 つめは `temperatures[0]`、最後は `temperatures[temperatures.length - 1]`。
- 関数は **結果を `return` で返す**。表示（`console.log`）は関数の外でする。

---

## 5. ローカル Git（自分の PC の中で履歴を残す）

**ローカル Git** ＝ インターネットを使わずに、**自分の PC の中だけで** ファイルの変更の履歴を残すこと。
ゲームのセーブと同じで、**コミット（セーブポイント）** を作っておけば、あとで「いつ・何を変えたか」が分かり、前の状態にも戻せる。

| コマンド | 何をする | ゲームでいうと |
|----------|----------|----------------|
| `git init` | フォルダを「履歴を残すフォルダ（リポジトリ）」にする | セーブデータを作れるようにする（最初に 1 回） |
| `git status` | いまの状態を見る（赤＝未選択 / 緑＝選択済み） | ステータス画面 |
| `git add .` | セーブする物を選ぶ | 持ち物を選ぶ |
| `git commit -m "メモ"` | セーブポイントを作る | セーブ |
| `git log --oneline` | セーブポイントの一覧を見る | セーブデータ一覧 |
| `git diff` | 前のセーブから変わったところを見る | 前回との比較 |

```
編集する → git add . → git commit -m "メモ" → また編集する → …
```

> 最初の 1 回だけ、名前とメールを設定する（**名前はニックネーム、メールは講師が配るもの**）。
>
> ```bash
> git config --global user.name "ニックネーム"
> git config --global user.email "講師が配るアドレス"
> ```

---

## 6. 困ったら（この順で見る）

| 症状 | 確認すること |
|------|--------------|
| 何も表示されない | Live Server で開いた？ Console に赤いエラーが出ていない？ |
| `Assignment to constant variable.` | `const` に入れ直そうとした。入れ直すなら `let` |
| `undefined` が出る | 変数名のつづり間違い？ 関数で `return` を忘れた？ |
| 合計が `NaN` | `let total = 0;` の `= 0` を忘れた？ |
| `${temperature}` がそのまま出る | `"` ではなく **バッククォート** `` ` `` で囲んだ？ |
| `git: command not found` | Git が入っていない。講師を呼ぶ |
| `Please tell me who you are.` | `git config` で名前とメールを設定していない |
| `nothing to commit` | ファイルを **保存** した？（タブの ● は未保存の合図） |
| `git log` から抜けられない | `q` を押す |

---

## 7. 今日のまとめ 3 行

1. **道具は VS Code・Live Server・Console・Git。結果とエラーは Console で見る（`console.log` は `Serial.println` の代わり）。**
2. **型は書かない。入れ直さない値は `const`、入れ直す値は `let`。比べるのは `===`。文に変数を入れるのは `` `${ }` ``。**
3. **ローカル Git は「編集 → `add` → `commit`」のくり返し。`git log` でセーブポイントの一覧が見られる。**

---

## 8. 宿題

- **練習3 `practice-03-local-git`（自分の PC で初コミット）** を家でやって、**コミットを 2 つ** 作ってくる。
  - 早く終わった人は授業中に着手してよい。
  - `steps.md` の `____` を埋めながら進める。
  - `git config` の名前はニックネーム。`main.js` に **本名・学校名・住所は書かない**。
- 次回の冒頭で `git log --oneline` の画面を講師に見せる。
- 練習1・2 が授業内で終わらなかった人は、続きを家でやって Console を見られるようにしておく。

> 次回（第2回）は **ブラウザで動かす（DOM とイベント）**。今日は `show(…)` にまかせていた「画面に出す」を、
> 自分の JS で書けるようになる。ボタンを押したら画面が変わる、までやる。
