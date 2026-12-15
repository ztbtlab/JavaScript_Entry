// 練習2 の模範解答: 新しく足したページ（URL は「/about」）
// TODO 1: app の中に about フォルダを作り、その中にこの page.js を作った
//
// ファイル名は必ず page.js。フォルダ名 about が、そのまま URL の /about になる。

import Link from "next/link";

// 関数の名前は自由（About でなくてもよい）。ただし大文字で始める
export default function About() {
  return (
    <>
      <h1>このサイトについて</h1>
      <p>Next.js の練習で作ったサイト。ページを 1 枚ずつ足していく。</p>
      <ul>
        <li>好きなもの: ロボットづくり</li>
        <li>いま練習していること: Next.js でページを増やす</li>
      </ul>

      {/* 余裕があれば: トップへ戻るリンク */}
      <p>
        <Link href="/">← トップへ戻る</Link>
      </p>
    </>
  );
}
