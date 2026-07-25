# ☀️ 마음 상담소 (Mind Care Station)

> **"오늘 하루도 정말 고생 많으셨어요. 당신의 이야기를 들려주세요, 따스한 햇살 같은 위로를 건네드릴게요."**

`마음 상담소`는 사용자가 마음속 힘들었던 일이나 누구에게도 말하지 못했던 속상함을 털어놓았을 때, **Gemini 3.6 Flash AI API**를 활용하여 진심 어린 공감과 새로운 용기를 북돋아주는 따뜻한 위로 편지를 생성해주는 힐링 웹 애플리케이션입니다.

---

## 🎨 디자인 & 분위기
- **햇살 특유의 밝고 화창한 분위기**: 따스한 크림 톤과 싱그러운 초록(`Emerald`), 청량한 파랑(`Sky Blue`) 강조색.
- **부드럽고 사랑스러운 감성**: 부드러운 카드 곡선, 잔잔한 조명 효과, 마음을 진정시키는 BGM, 음성 편지 낭독(TTS) 기능.

---

## 🛠️ 주요 기능
1. **마음 털어놓기 (고민 입력 & 감정/위로 톤 선택)**
   - 지친 마음, 억울했던 순간, 불안한 고민 등 편하게 입력.
   - 다정한 언니/오빠 톤, 차분한 힐링 가이드 톤, 열정적인 응원 톤, 깊은 지혜 편지 톤 선택 가능.
2. **AI 위로 편지 & 응원 카드 생성 (Gemini API)**
   - 한눈에 마음을 안아주는 공감 헤드라인.
   - 깊은 감정을 보듬어주는 3~5단락의 세심한 맞춤형 편지.
   - 마음에 품을 소중한 명언/골든 프레이즈.
   - 나를 돌보는 가벼운 힐링 미니 행동 팁 3가지.
   - 세상에 하나뿐인 칭호/긍정 뱃지 부여.
3. **음성 편지 낭독 (TTS - Text to Speech)**
   - 편지를 따뜻한 음성으로 들려주어 감동을 더합니다.
4. **마음함 (보관함)**
   - 작성된 위로 편지를 로컬 스토리지에 저장하여 언제든 다시 꺼내 읽어볼 수 있습니다.
5. **잔잔한 마음 소리 (힐링 오디오)**
   - 숲속 새소리, 파도 소리, 부드러운 빗소리 등 분위기 있는 잔잔한 배경음 재생.
6. **오늘의 한 줄 햇살**
   - 매일 가슴을 채워주는 햇살 같은 명언 카드.

---

## 🚀 프로젝트 구조 & Vercel 배포 가이드

이 프로젝트는 **프론트엔드 React(Vite)**와 **서버리스 API (`api/generate.js`)**로 완벽하게 분리되어 Vercel에 1-Click으로 배포할 수 있습니다.

### File Structure
```
├── api/
│   └── generate.js         # Vercel Serverless Function (Gemini API 서버 연동)
├── src/
│   ├── components/         # UI 컴포넌트
│   ├── utils/              # 힐링 오디오/TTS 등 유틸리티
│   ├── types.ts            # 타입 정의
│   ├── App.tsx             # 메인 애플리케이션
│   └── index.css           # Tailwind CSS
├── server.ts               # 로컬 개발 및 Node.js 통합 서버
├── vercel.json             # Vercel 배포 라우팅 설정
├── package.json
├── .env.example
├── README.md
├── LICENSE
└── index.html
```

---

## 🔑 환경변수 설정

이 프로젝트는 API 키를 클라이언트에 직접 노출하지 않고 서버리스 함수/백엔드에서 안전하게 호출합니다.

1. [Google AI Studio](https://aistudio.google.com/)에서 Gemini API Key를 발급받으세요.
2. `.env` 파일 생성 후 다음 항목을 등록하세요:
   ```env
   GEMINI_API_KEY="your_gemini_api_key_here"
   ```

---

## 📦 설치 및 로컬 실행

```bash
# 1. 의존성 패키지 설치
npm install

# 2. 로컬 개발 서버 실행 (Express + Vite 통합)
npm run dev

# 3. 브라우저 접속
http://localhost:3000
```

---

## ☁️ Vercel 배포 방법

1. GitHub 레포지토리에 이 프로젝트를 커밋 및 푸시합니다.
2. [Vercel](https://vercel.com)에 로그인하고 `Add New Project`를 클릭합니다.
3. 푸시한 GitHub 레포지토리를 임포트합니다.
4. **Environment Variables** 설정에 다음을 추가합니다:
   - Name: `GEMINI_API_KEY`
   - Value: `(당신의 Gemini API 키)`
5. `Deploy` 버튼을 누르면 약 1분 이내로 배포가 완료됩니다!

---

## 📄 라이선스
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
