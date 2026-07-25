import { GoogleGenAI, Type } from '@google/genai';

export default async function handler(req, res) {
  // CORS configuration for serverless calls
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { story, mood, tone } = req.body || {};

    if (!story || typeof story !== 'string' || !story.trim()) {
      return res.status(400).json({ error: '마음을 털어놓을 이야기를 작성해주세요.' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({
        error: 'GEMINI_API_KEY 환경변수가 설정되지 않았습니다. Vercel 대시보드나 .env 파일에 API 키를 설정해주세요.'
      });
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const prompt = `
사용자가 다음과 같은 고민이나 힘들었던 일, 또는 알아줬으면 하는 마음을 털어놓았습니다:
- 사용자의 이야기: "${story}"
- 현재 기분/감정 상태: "${mood || '지치고 힘듦'}"
- 희망하는 위로 톤: "${tone || '따뜻하고 다정한 언니/오빠 같은 위로'}"

당신은 지친 영혼을 따뜻하게 보듬고 새로운 희망을 안겨주는 '마음 상담소'의 다정하고 지혜로운 마음 멘토입니다.
위 이야기를 바탕으로 사용자의 감정을 깊이 공감해주고, 마음의 짐을 덜어줄 수 있는 섬세하고 정성 어린 편지와 응원을 작성하세요.
상투적이거나 뻔한 교과서적 조언은 피하고, 은유와 진심 어린 따스함, 그리고 실질적으로 마음을 어루만져 주는 어조로 작성해주세요.

다음 JSON 구조에 맞춰 응답해주세요:
- empathyHeader: 마음을 한눈에 안아주는 따뜻한 헤드라인 문장 (예: "오늘 정말 고생 많으셨어요. 당신의 무거운 마음을 편히 내려놓으셔도 돼요.")
- letterTitle: 편지의 제목 (예: "비 온 뒤 찾아오는 가장 맑은 햇살처럼")
- letterBody: 마음을 달래고 새로운 힘을 주는 정성스러운 위로의 편지 전문 (3~5단락으로 진심을 담아 풍부하게 작성)
- encouragementQuote: 언제든 기억하고 되새길 수 있는 마음에 간직할 명언/골든 프레이즈
- actionableHealingTips: 마음을 편안하게 해 줄 가벼운 힐링 미니 행동 조언 3가지 (문자열 배열)
- positivityBadge: 사용자의 소중함을 나타내는 선물 같은 칭호/뱃지 문구 (예: "✨ 폭풍 속에서도 피어나는 소중한 꽃")
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            empathyHeader: { type: Type.STRING },
            letterTitle: { type: Type.STRING },
            letterBody: { type: Type.STRING },
            encouragementQuote: { type: Type.STRING },
            actionableHealingTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            positivityBadge: { type: Type.STRING },
          },
          required: [
            'empathyHeader',
            'letterTitle',
            'letterBody',
            'encouragementQuote',
            'actionableHealingTips',
            'positivityBadge',
          ],
        },
      },
    });

    const responseText = response.text || '';
    const parsedData = JSON.parse(responseText);

    return res.status(200).json({
      success: true,
      data: parsedData,
    });
  } catch (error) {
    console.error('Gemini API Error:', error);
    return res.status(500).json({
      error: '위로의 편지를 작성하는 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.',
      details: error?.message || String(error),
    });
  }
}
