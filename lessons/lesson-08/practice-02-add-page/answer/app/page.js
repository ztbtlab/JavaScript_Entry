// 練習2 の模範解答: トップページ（URL は「/」）
// 授業中は開かないこと。詰まった人だけ講師の許可のもとで参照する。

// TODO 2: next/link から Link を借りてくる
// （波カッコなしで借りる。Link は next/link の「主役（export default）」だから）
import Link from "next/link";

export default function Home() {
  return (
    <>
      <h1>トップページ</h1>
      <p>ここは URL の「/」に当たるページ。ファイルは app/page.js。</p>
      <p>このページから、自分で作った「このサイトについて」のページへ行けるようにしよう。</p>

      {/* TODO 3: about ページへのリンク */}
      <p>
        <Link href="/about">このサイトについて →</Link>
      </p>
    </>
  );
}
