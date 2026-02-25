# 大喜利お題ジェネレーター

キーワードを入力するだけでプロ級の大喜利お題を自動生成するWebアプリです。

## 使用技術
- **フロントエンド**: Next.js 14 (React)
- **AI**: Google Gemini 1.5 Flash（無料枠あり）
- **ホスティング**: Vercel（無料）

## 無料枠の目安
Google Gemini 1.5 Flash の無料枠：**1日1,500リクエスト / 月100万トークン**
→ 1日に何百人でも使える

---

## デプロイ手順（30分で完了）

### 1. Gemini APIキーを取得
1. https://aistudio.google.com にアクセス
2. 「Get API key」→「Create API key」
3. キーをコピーしておく

### 2. GitHubにアップロード
1. https://github.com で新しいリポジトリを作成（名前例：daigiri-app）
2. このフォルダの中身をすべてアップロード

```bash
git init
git add .
git commit -m "first commit"
git remote add origin https://github.com/あなたのユーザー名/daigiri-app.git
git push -u origin main
```

### 3. Vercelにデプロイ
1. https://vercel.com にGitHubアカウントでサインイン
2. 「New Project」→ GitHubリポジトリを選択
3. 「Environment Variables」で以下を追加：
   - Key: `GEMINI_API_KEY`
   - Value: （取得したAPIキーを貼り付け）
4. 「Deploy」をクリック

→ `https://daigiri-app.vercel.app` のようなURLが発行されます！

---

## ローカルで動かす場合

```bash
# .env.local ファイルを作成
cp .env.local.example .env.local
# .env.local を編集してAPIキーを入力

npm install
npm run dev
# → http://localhost:3000 で起動
```
