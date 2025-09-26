// test-gemini.js
const axios = require("axios");

// 환경 변수 로드
require("dotenv").config();

async function testGemini() {
  try {
    console.log("🌟 Gemini API 테스트 시작...");

    const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;

    if (!API_KEY) {
      console.error("❌ Gemini API 키가 설정되지 않았습니다.");
      console.log("💡 .env 파일에 EXPO_PUBLIC_GEMINI_API_KEY를 설정하세요.");
      return;
    }

    console.log("✨ API 호출 중... (모델: gemini-2.5-flash)");

    const response = await axios.post(
      // 💡 모델 이름을 gemini-2.5-flash로 변경했습니다.
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: "안녕! 네 이름은 뭐니?",
              },
            ],
          },
        ],
      }
    );

    console.log("✅ API 호출 성공!");
    console.log("📋 응답:", response.data);

    if (response.data.candidates && response.data.candidates[0]) {
      const aiResponse = response.data.candidates[0].content.parts[0].text;
      console.log("🤖 Gemini 응답:", aiResponse);
    }
  } catch (error) {
    console.error("❌ 테스트 실패:");
    console.error("오류:", error.message);

    if (error.response) {
      console.error("상태 코드:", error.response.status);
      console.error("응답:", error.response.data);
    }
  }
}

// 테스트 실행
testGemini();
