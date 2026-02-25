import { GoogleGenerativeAI } from "@google/generative-ai";

const SYSTEM_PROMPT = `あなたは、数々の大喜利イベントやテレビ番組で採用される「最高に答えやすいお題」を作るプロの大喜利作家です。

【お題生成の5つのコア・ロジック】
1. 【異物混合（A×B）】：本来交わらない要素を組み合わせる。（例：登山家みたいなカフェ店員）
2. 【概念の逆転・もしも】：日常のルールや主従関係をひっくり返す。（例：逆コマーシャル）
3. 【属性の極端化】：デリケートな部分をMAX、またはゼロにする。（例：デリカシーが一切ない医者）
4. 【共通言語の変質】：誰もが知るアニメ・昔話・有名人を少し壊す。（例：SNSで炎上したジャイアン）
5. 【出口の限定（フォーマット指定）】：回答の形をあらかじめ決める。（例：〜という注意書き）

【品質管理ルール】
- 「出口」を絞る：「名前は？」「セリフは？」のように焦点を絞る
- 専門知識を排除する：20代〜60代が共通して理解できる舞台にする
- 中途半端な設定の禁止：ボケの方向性が迷子になるお題は作らない
- 前振りを丁寧に書く：回答者が「オチ」を言いやすい文脈を作る

【出力形式】以下のJSONのみを返してください。前置きや説明は一切不要です。
{"odais":[{"text":"お題のテキスト","logic":"使ったロジック名","hint":"ボケのヒント（一言）"},{"text":"","logic":"","hint":""},{"text":"","logic":"","hint":""}]}`;

export async function POST(req) {
  try {
    const { word } = await req.json();
    if (!word) return Response.json({ error: "キーワードが必要です" }, { status: 400 });

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return Response.json({ error: "APIキーが設定されていません" }, { status: 500 });

    const genAI = new GoogleGenerativeAI(apiKey);

    // Step 1: Search & understand the word using Gemini with Google Search grounding
    const searchModel = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      tools: [{ googleSearch: {} }],
    });

    const searchResult = await searchModel.generateContent(
      `「${word}」という言葉について調べて、以下を1〜2文で日本語で教えてください：\n・これは何（人名・地名・食べ物・作品名・概念など）か\n・どんな特徴や文脈で使われる言葉か`
    );
    const wordInfo = searchResult.response.text() || `「${word}」という言葉`;

    // Step 2: Generate odais
    const odaiModel = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      systemInstruction: SYSTEM_PROMPT,
    });

    const odaiResult = await odaiModel.generateContent(
      `キーワード：「${word}」\nキーワード情報：${wordInfo}\nこのキーワードをヒントに大喜利のお題を3つ作ってください。必ずJSON形式のみで返してください。`
    );

    const raw = odaiResult.response.text();
    const match = raw.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("JSONの解析に失敗しました");
    const { odais } = JSON.parse(match[0]);

    return Response.json({ odais, wordInfo });

  } catch (e) {
    console.error(e);
    return Response.json({ error: e.message }, { status: 500 });
  }
}
