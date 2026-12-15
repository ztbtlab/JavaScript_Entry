// layout.js = 全部のページに共通する「枠」。ここは触らなくてよい（読むだけ）
//
// どのページを開いても、上の青い帯（header）と下の一行（footer）は同じ。
// {children} の場所に、いま開いているページ（page.js）の中身が入る。

import "./globals.css";

export const metadata = {
  title: "第8回 練習2: ページを足す",
  description: "Next.js でページを 1 枚足して、リンクでつなぐ練習",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>
        <header className="site-header">わたしの Next.js サイト</header>
        <main>{children}</main>
        <footer className="site-footer">第8回 Next.js 体験</footer>
      </body>
    </html>
  );
}
