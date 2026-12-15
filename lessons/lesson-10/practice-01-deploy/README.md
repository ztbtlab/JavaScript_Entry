# 練習1: 自分のアプリを公開できる形にする

**今日の本命。** 第8・9回で作ってきた自分の Next.js アプリを、
**Cloudflare Workers（クラウドフレア ワーカーズ）** で公開できる形に整える。

## ⚠️ 最初に読む: 公開（deploy）は講師がやる

- Cloudflare の**アカウントはみんなは作らない**。`wrangler login` も**しない**。
- みんなの仕事は **「手元で `npm run preview` まで確かめて、push して、公開依頼票を出す」** まで。
- 公開（`npm run deploy`）は、**講師が講師のアカウントで**、講師のパソコンから行う。
- 公開 URL は講師が返してくれる（`https://jsentry-10-xx.….workers.dev` の形）。

> もし画面に「ログインしてください」「Cloudflare にサインイン」と出たら、**そこで止めて講師を呼ぶ**。
> 自分のメールアドレスで登録しないこと。

## 問題

自分のアプリのフォルダ（`package.json` がある場所）に、次の準備をする。

1. **秘密チェック**: 秘密や個人情報がコミットされない状態か確かめる
2. **道具を入れる**: `@opennextjs/cloudflare` と `wrangler` を `npm install` する
3. **設定ファイルを置く**: この練習フォルダの `wrangler.jsonc` / `open-next.config.ts` をコピーし、`____` を埋める
4. **3 か所を書き足す**: `package.json` のスクリプト、`next.config.mjs`、`.gitignore`
5. **手元で本番のお試し**: `npm run preview` で動くか確かめる
6. **push して公開依頼票を出す**: `deploy-request.md` を埋めて PR の説明に貼る

**完成条件**: `npm run preview` で、`http://localhost:8787` に自分のアプリが出る。
そのブランチを push して、公開依頼票を出せたら合格。

## なぜこんな準備がいるの？（しくみ）

```
自分のパソコン                          インターネット
┌──────────────┐  ① npm run preview   ┌───────────────────┐
│ Next.js アプリ │ ── 手元でお試し       │ Cloudflare Workers │
│ （第8・9回）   │                      │  （世界中から見える）│
└──────┬───────┘                      └─────────▲─────────┘
       │ ② git push                               │ ④ npm run deploy
       ▼                                          │
   GitHub（PR） ──── ③ 講師が取ってくる ───► 講師のパソコン
```

- **OpenNext**（`@opennextjs/cloudflare`）: Next.js のアプリを、Cloudflare Workers で動く形に**変換する道具**。
- **wrangler**（ラングラー）: Cloudflare Workers を手元で動かしたり、公開したりする**コマンド**。
- **`wrangler.jsonc`**: 「どんな名前で」「どんな設定で」公開するかを書いた**設定ファイル**。

## 進め方

### 1. 秘密チェック（5 分）

```bash
cd 自分のアプリのフォルダ   # package.json がある場所
git status
```

- `.env` や `.env.local` が出てきたら **そこで止めて講師を呼ぶ**（API キーなどが入っているかもしれない）。
- 画面の文字・画像に **本名・学校名・住所・顔写真** が無いか、`npm run dev` で開いて目で確かめる。

### 2. 道具を入れる（5 分）

```bash
npm install @opennextjs/cloudflare
npm install --save-dev wrangler
```

### 3. 設定ファイルを置く（5 分）

この練習フォルダから、次の 2 つを**自分のアプリのフォルダ**（`package.json` の隣）にコピーする。

| ファイル | やること |
|----------|----------|
| `wrangler.jsonc` | `____` の **2 か所**を `jsentry-10-（自分の記号）` に書き換える（2 つとも同じ名前） |
| `open-next.config.ts` | そのままコピー（書き換えない） |

> 名前に使えるのは **小文字の英字・数字・ハイフン（`-`）** だけ。
> この名前は公開 URL の頭になる。**本名や学校名は入れない**。

### 4. 3 か所を書き足す（10 分）

**① `package.json` の `"scripts"` に 2 行足す**（前の行の最後にカンマ `,` を忘れずに）

```json
"preview": "opennextjs-cloudflare build && opennextjs-cloudflare preview",
"deploy": "opennextjs-cloudflare build && opennextjs-cloudflare deploy"
```

**② `next.config.mjs` を直す**

- `cacheComponents: true,` の行があれば**消す**（残っていると preview で 500 エラーになる）
- ファイルの**いちばん最後**に次の 1 行を足す

```js
import("@opennextjs/cloudflare").then((m) => m.initOpenNextCloudflareForDev());
```

**③ `.gitignore` の最後に書き足す**（中身は `answer/gitignore-additions.txt` をコピー）

```
.open-next
.wrangler
.dev.vars*
```

> `answer/public/_headers` は、自分のアプリの `public/` フォルダにコピーしておくと表示が少し速くなる（**やらなくても公開できる**）。

### 5. 手元で本番のお試し（5〜10 分）

```bash
npm run preview
```

- しばらく待つと `Ready on http://localhost:8787` と出る。そのアドレスをブラウザで開く。
- 自分のアプリが出れば成功。止めるときはターミナルで `Ctrl + C`。
- 1 回目は変換（build）に 1〜2 分かかる。**途中で止めずに待つ**。

### 6. push して公開依頼票を出す（5 分）

```bash
git switch -c feature/lesson-10-final-xx      # まだ作っていなければ（xx は自分の記号）
git add .
git status                                     # .env / .open-next / node_modules が無いか最終確認
git commit -m "#XX 公開の準備をした"
git push -u origin feature/lesson-10-final-xx
```

GitHub で PR を作り、説明の最後に **`deploy-request.md` を埋めたもの**を貼る。
貼ったら講師に「公開依頼を出しました」と伝える。講師が deploy して、PR に公開 URL を書いてくれる。

## ヒント

1. **`npm run preview` が `Missing script` と言う** → `package.json` の `"scripts"` に書き足せていない。カンマも確認。
2. **ブラウザで 500 Internal Server Error** → `next.config.mjs` の `cacheComponents: true` を消したか確認。消したらもう一度 `npm run preview`。
3. **`Cannot find module '@opennextjs/cloudflare'`** → 手順 2 の `npm install` がまだ。アプリのフォルダで実行したか確認。
4. **`wrangler.jsonc` で怒られる** → `name` と `service` の 2 か所が**同じ名前**か、`____` が残っていないか確認。
5. **ブラウザが「ログイン」画面を開いた** → 何もせず閉じて講師を呼ぶ（`npm run deploy` を自分で打っていないか確認）。
6. エラーが出たら、**ターミナルの赤い行の 1 行目**を読む。全部読まなくてよい。

## チェックポイント

- [ ] **秘密**: `git status` に `.env` / `.dev.vars` が出てこない
- [ ] **個人情報**: 画面に本名・学校名・住所・顔写真が出てこない
- [ ] **設定**: `wrangler.jsonc` の `name` と `service` が `jsentry-10-（自分の記号）` で同じ
- [ ] **設定**: `next.config.mjs` に `cacheComponents: true` が無い
- [ ] **動作**: `npm run preview` で `http://localhost:8787` に自分のアプリが出た
- [ ] **提出**: ブランチを push し、PR に公開依頼票を貼った
- [ ] **約束**: 自分では `wrangler login` も `npm run deploy` もしていない

## 見本（answer/ フォルダ）

`answer/` に、記号が `a7` の人の場合の**完成した設定ファイル一式**が入っている。

| ファイル | 中身 |
|----------|------|
| `answer/wrangler.jsonc` | `name` / `service` を埋めた完成形 |
| `answer/open-next.config.ts` | そのままコピーする設定 |
| `answer/next.config.mjs` | `cacheComponents` を消して 1 行足した形 |
| `answer/package.json` | `preview` / `deploy` のスクリプトと、足した道具（`dependencies` / `devDependencies`）の例 |
| `answer/gitignore-additions.txt` | `.gitignore` に書き足す行 |
| `answer/public/_headers` | 表示を速くする設定（任意） |
| `answer/deploy-request.md` | 公開依頼票の記入例 |

設定ファイルは**写してよい**（自分で考えて書くものではない）。ただし `name` は自分の記号に変えること。

## 余裕があれば（発展）

- `npm run build`（Next.js だけのビルド）と `npm run preview`（Cloudflare 用に変換してからのお試し）の**違い**を、ターミナルに出た文字を比べて説明してみる。
- 自分のアプリの `README.md` に「動かし方（`npm install` → `npm run dev`）」と「公開 URL」を書いておく（練習3 の提出チェックにもなる）。

---

## 講師用: まとめて公開する手順

生徒のパソコンでは `wrangler login` しない（講師のログイン情報が生徒の端末に残るため）。
公開は **講師のパソコン** で、生徒の push したブランチを取ってきて行う。

### 最初に 1 回だけ

```bash
npx wrangler login     # ブラウザが開くので、講師の Cloudflare アカウントで許可する
npx wrangler whoami    # 講師のアカウントになっているか確認
```

### 生徒 1 人ごと（公開依頼票の順に）

```bash
git fetch origin
git switch feature/lesson-10-final-xx
cd （公開依頼票に書かれたアプリのフォルダ）
npm ci                               # package-lock.json どおりに入れる
git status                           # .env などが無いか講師も確認
grep '"name"' wrangler.jsonc         # jsentry-10-xx になっているか（他の生徒とかぶらないか）
npm run deploy                       # 変換して公開。最後に https://jsentry-10-xx.….workers.dev が出る
```

- 出てきた公開 URL を、その生徒の PR にコメントで返す。
- 名前が他の生徒とかぶると、**後から公開した方で上書きされる**。記号が違えばかぶらない。
- 秘密（API キーなど）が必要なアプリは、コードに書かせず、講師が `npx wrangler secret put 名前` で入れる。
- 公開をやめるときは `npx wrangler delete --name jsentry-10-xx`。公開しておく期間（例: 年度末まで）は事前に決めておく。
- Cloudflare の無料プランで足りる（小さな Next.js アプリで圧縮後およそ 1 MB。無料プランの上限は 3 MB）。
- `npx @opennextjs/cloudflare migrate`（設定ファイルを自動で作るコマンド）は、途中で Cloudflare へのログインを求めるので、**生徒には使わせない**。この練習の設定ファイルをコピーする方法にしている。
