// 練習3: はじめてのリポジトリ（完成版の一例）
// 授業中は開かないこと。この練習の答えは「中身」ではなく「git log にコミットが 2 つ並ぶこと」。
//
// 使い方: index.html の <script src="main.js"> を <script src="answer.js"> に差し替えると
//        完成した表示になり、Console に「自己チェック」の合否が出る。

const favoriteThing = "ロボット";
const myGoal = "センサーの値をグラフにしたい";

console.log(`好きなもの: ${favoriteThing}`);
console.log(`やってみたいこと: ${myGoal}`);
show(`好きなもの: ${favoriteThing}`);
show(`やってみたいこと: ${myGoal}`);

// ----- steps.md の穴埋めの答え（講師用） -----
// ⓪ git --version
// ① git config --global user.name "ニックネーム"     ← 本名は入れない
//    git config --global user.email "講師が配るアドレス"
// ② cd でコピーした my-first-repo フォルダに移動（VS Code で「フォルダーを開く」→ ターミナルでも可）
// ③ git init
// ④ git status    （赤い字 = まだ選ばれていないファイル）
// ⑤ git add .     → git status で緑になったのを確認
// ⑥ git commit -m "最初のコミット"
// ⑦ main.js の myGoal を書いて保存 → git status → git diff → git add . → git commit -m "やってみたいことを追加"
// ⑧ git log --oneline   （コミットが 2 行並べば完成）
//
// 説明のしかた: add は「セーブする物を選ぶ」、commit は「セーブポイントを作る」、
//               log は「セーブポイントの一覧」。ゲームのセーブにたとえる。

// ----- ここから下は「自己チェック」。期待値とズレていたら赤く知らせる -----
function check(label, actual, expected) {
  if (actual === expected) {
    console.log("OK ✓", label, "=", actual);
  } else {
    console.error("NG ✗", label, "= 期待値", expected, "なのに", actual);
  }
}

check("favoriteThing が空欄（____）のままでない", favoriteThing !== "____", true);
check("myGoal が空欄（____）のままでない", myGoal !== "____", true);
check("画面の行数", document.getElementById("log").children.length, 2);

console.log("practice-03-local-git: 初期化完了");
