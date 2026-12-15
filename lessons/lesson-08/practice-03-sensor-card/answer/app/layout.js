// layout.js = 全部のページに共通する「枠」。ここは触らなくてよい（読むだけ）

import "./globals.css";

export const metadata = {
  title: "第8回 練習3: センサーカード",
  description: "コンポーネントと props、map でカードを並べる練習",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
