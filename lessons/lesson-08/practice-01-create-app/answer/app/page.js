// 練習1 の模範解答: create-next-app で作った app/page.js を書き換えたもの
// 授業中は開かないこと。詰まった人だけ講師の許可のもとで参照する。
//
// create-next-app が最初に作る page.js には、ロゴ画像やボタンがたくさん入っている。
// 練習1 では、それを全部消して「自分の文章」に置きかえた。
// 見た目（className={styles.page} など）は page.module.css をそのまま使っている。

import styles from "./page.module.css";

// export default = 「このファイルの主役はこの関数」という印。
// Next.js は app/page.js の主役を「/（トップ）のページ」として表示する。
export default function Home() {
  // return のカッコの中は HTML そっくりの書き方（JSX＝ジェイエスエックス）。
  // ルール: いちばん外側は 1 つのタグで包む / class ではなく className と書く
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>はじめての Next.js</h1>
        <p>page.js を書き換えて保存すると、ブラウザが自動で新しくなる。</p>
        <ul>
          <li>好きなもの: ロボットづくり</li>
          <li>今日やったこと: create-next-app でアプリを作った</li>
        </ul>
      </main>
    </div>
  );
}
