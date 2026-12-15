# 授業ロードマップ（全 10 回 / 1 回 2 時間）

`CURRICULUM_DESIGN.md` の「10 回の授業ロードマップ（要約）」の詳しい版です。
各回の時間配分・練習・自主学習（宿題）・教材リンクをまとめます。
教材そのものは `lessons/lesson-XX/` にあり、GitHub Pages で開けます。

- 授業ページ（ハブ）: <https://ztbtlab.github.io/JavaScript_Entry/>
- 各回のフォルダの中身（どの回も同じ形）
  - `index.html` … 生徒が最初に開くハブページ
  - `student-note.md` … 生徒用ノート（授業の要点と宿題）
  - `slides/` … 授業スライド（講師用。Reveal.js。スライドごとに講師メモ付き）
  - `practice-0X-*/` … 練習。`main.js` などは穴あき（TODO）、`answer.js` / `answer/` は講師用の完成版

---

## 1 回の時間配分（基本形）

| 時間 | 内容 |
|------|------|
| 0:00〜0:10 | 前回のふり返り（口頭クイズ・宿題の紹介） |
| 0:10〜0:25 | 今日の道具とゴールの説明（スライド） |
| 0:25〜0:45 | 練習1（全員で手を動かす） |
| 0:45〜0:50 | 休憩 |
| 0:50〜1:05 | 本命の考え方の説明 |
| 1:05〜1:40 | 練習2（今日の本命） |
| 1:40〜2:00 | 練習3 に着手（発展 / 宿題）・まとめ |

回によって前後します。第6回以降はハブページ・スライドに、その回の時間配分を載せています。
第10回は発表会（1 人 3 分 ＋ 質問 1 分）が入るため、ハブページの流れに従います。

---

## Phase 1: 基礎とブラウザ操作

### 第 1 回 JS 構文基礎 + ローカル Git

- **到達点**: 開発環境のセットアップと初コミットができる
- **練習**
  1. 温度で「暑い / ちょうどいい / 寒い」を判定する（変数・型・条件分岐・関数）
  2. センサー値の配列から合計・平均・最大を求める（配列・ループ）
  3. 自分の PC で初コミット（`git init` / `add` / `commit`）
- **自主学習**: 練習3 でコミットを 2 つ作り、次回の冒頭で `git log --oneline` を見せる
- **教材**: <https://ztbtlab.github.io/JavaScript_Entry/lessons/lesson-01/>

### 第 2 回 ブラウザで動かす（DOM / イベント）

- **到達点**: クリックで画面の文字を変えられる
- **練習**: ボタンで文字色を変える / 入力を大文字に変換 / ラジオで挨拶切替
- **自主学習**: 練習3 を自分で拡張する（選択肢を増やす、名前入力欄を足す など）
- **教材**: <https://ztbtlab.github.io/JavaScript_Entry/lessons/lesson-02/>

## Phase 2: ロジック整理と UI 状態

### 第 3 回 関数で整理する

- **到達点**: `map` / `filter` で配列を扱える
- **練習**: 関数で整理 / `map` で変換 / `filter` で絞り込み
- **自主学習**: 練習3（気温の配列から 25 度以上だけ残す）を家で仕上げる
- **教材**: <https://ztbtlab.github.io/JavaScript_Entry/lessons/lesson-03/>

### 第 4 回 状態を持つ UI

- **到達点**: カウンター・トグル・フォーム検証が作れる
- **練習**: カウンター / トグル / フォーム検証
- **自主学習**: 練習1 のカウンターに「リセット」「5 ずつ増やす」を足す
- **教材**: <https://ztbtlab.github.io/JavaScript_Entry/lessons/lesson-04/>

### 第 5 回 モジュール分割と Pull Request

- **到達点**: ブランチ → PR → マージができる
- **練習**: モジュール分割 / ブランチと PR / 三択クイズ
- **自主学習**: 練習3（三択クイズ）を 4 ファイルに分けて作り、PR で提出
- **教材**: <https://ztbtlab.github.io/JavaScript_Entry/lessons/lesson-05/>
- この回から、提出は `feature/lesson-0X-...-xx` ブランチ → PR になります（`xx` は講師が配る記号）

## Phase 3: Node.js と Web の仕組み

### 第 6 回 Node.js 入門（Arduino のログを処理する）

- **到達点**: CSV 集計 CLI が書ける
- **練習**: `node` と `process.argv` / Arduino のログ（CSV）を読んで集計 / センサーログ集計コマンド
- **自主学習**: 練習3（ファイル名・列・しきい値を引数で受ける集計コマンド）を PR で提出
- **教材**: <https://ztbtlab.github.io/JavaScript_Entry/lessons/lesson-06/>
- **事前準備**: 生徒の PC に Node.js（LTS、22 系以上）

### 第 7 回 Web の仕組みと外部 API

- **到達点**: `fetch` で JSON を取って表示できる
- **練習**: JSON を `fetch` して表に / 公開 API（Open-Meteo）で今の気温 / 都市を選んで天気（3 つの状態と失敗の扱い）
- **自主学習**: 練習3 を PR で提出
- **教材**: <https://ztbtlab.github.io/JavaScript_Entry/lessons/lesson-07/>
- **事前準備**: 教室のネットワークから `api.open-meteo.com` に届くか確認

## Phase 4: フレームワーク・AI・最終制作

### 第 8 回 Next.js 体験

- **到達点**: ページを 1 枚追加できる
- **練習**: `create-next-app` でアプリを作る / `/about` ページを足す / センサーのカードをコンポーネントにして並べる
- **自主学習**: 練習3 を PR で提出（`node_modules` は入れない）
- **教材**: <https://ztbtlab.github.io/JavaScript_Entry/lessons/lesson-08/>
- **事前準備**: Node.js 20.9 以上、教室から npm の配布元に届くか確認

### 第 9 回 AI で加速する

- **到達点**: 仕様 → 生成 → レビュー → 修正の流れを体験する
- **練習**: 仕様書を書く / AI のコードをレビューする / 最終制作の仕様書
- **自主学習**: 最終制作の `final-spec.md` と `ai-log.md` を PR で提出（AI の返事は講師が PR のコメントに貼る）
- **教材**: <https://ztbtlab.github.io/JavaScript_Entry/lessons/lesson-09/>
- **AI の使い方**: Claude は 18 歳以上が使う決まりのため、生徒は自分のアカウントを使わず、入力は講師の画面で行う

### 第 10 回 最終制作発表

- **到達点**: 公開 URL を提出できる
- **練習**: 自分のアプリを公開できる形にする（`npm run preview` まで） / 3 分発表と相互レビュー / 公開 URL の提出とふり返り
- **自主学習**: 1 年間のふり返りシートを 1 週間以内に同じ PR に push
- **教材**: <https://ztbtlab.github.io/JavaScript_Entry/lessons/lesson-10/>
- **公開**: Cloudflare Workers への公開（`npm run deploy`）は講師のアカウントで講師が行う。生徒はアカウントを作らない

---

## 自主学習で使えるサイト

`docs/教材リンク.md` にまとめています。授業の内容を復習するときは、MDN の日本語ページを辞書として使います。
