export const metadata = {
  title: "大喜利お題ジェネレーター",
  description: "キーワードを入力するだけでプロ級の大喜利お題を自動生成",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
