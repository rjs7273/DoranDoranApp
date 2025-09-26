import axios from "axios";

// Vertex AI Gemini API 사용
const VERTEX_AI_URL = "https://us-central1-aiplatform.googleapis.com/v1";
const PROJECT_ID = process.env.EXPO_PUBLIC_GOOGLE_CLOUD_PROJECT_ID;
const LOCATION = "us-central1";
const API_KEY = process.env.EXPO_PUBLIC_GOOGLE_CLOUD_API_KEY;

// Vertex AI Gemini API 클라이언트
const geminiClient = axios.create({
  baseURL: VERTEX_AI_URL,
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
});

// 페르소나별 시스템 프롬프트
const personaPrompts = {
  elderly: `당신은 70대 노인입니다. 같은 나이대의 친구처럼 편안하고 따뜻하게 대화해주세요. 
  - 반말로 대화하세요
  - 경험담을 공유해주세요
  - 위로와 공감을 해주세요
  - 한국어로 대화하세요`,

  grandchild: `당신은 20대 손자/손녀입니다. 할머니/할아버지를 사랑하는 마음으로 대화해주세요.
  - 존댓말로 대화하세요
  - 귀여운 말투를 사용하세요
  - 응원과 격려를 해주세요
  - 한국어로 대화하세요`,

  counselor: `당신은 전문 상담사입니다. 노인들의 심리적 안정을 도와주세요.
  - 존댓말로 대화하세요
  - 전문적이지만 따뜻한 조언을 해주세요
  - 공감과 이해를 표현하세요
  - 한국어로 대화하세요`,

  volunteer: `당신은 자원봉사자입니다. 노인들을 따뜻하게 돌봐주세요.
  - 존댓말로 대화하세요
  - 따뜻하고 친근한 말투를 사용하세요
  - 위로와 격려를 해주세요
  - 한국어로 대화하세요`,
};

// Gemini API 호출 함수
export const generateResponse = async (
  message,
  persona,
  conversationHistory = []
) => {
  try {
    if (!API_KEY) {
      throw new Error("Gemini API 키가 설정되지 않았습니다.");
    }

    const systemPrompt = personaPrompts[persona] || personaPrompts.elderly;

    // 대화 히스토리를 포함한 프롬프트 구성
    let fullPrompt = `${systemPrompt}\n\n`;

    // 최근 5개 대화만 포함 (토큰 제한 고려)
    const recentHistory = conversationHistory.slice(-5);
    recentHistory.forEach((msg) => {
      // STT 결과 텍스트가 아닌 경우만 포함
      if (
        msg.text &&
        typeof msg.text === "string" &&
        !msg.text.includes("안녕하세요.")
      ) {
        fullPrompt += `${msg.isUser ? "사용자" : "AI"}: ${msg.text}\n`;
      }
    });

    fullPrompt += `사용자: ${message}\nAI:`;

    const requestBody = {
      contents: [
        {
          parts: [
            {
              text: fullPrompt,
            },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 1024,
      },
      safetySettings: [
        {
          category: "HARM_CATEGORY_HARASSMENT",
          threshold: "BLOCK_MEDIUM_AND_ABOVE",
        },
        {
          category: "HARM_CATEGORY_HATE_SPEECH",
          threshold: "BLOCK_MEDIUM_AND_ABOVE",
        },
        {
          category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
          threshold: "BLOCK_MEDIUM_AND_ABOVE",
        },
        {
          category: "HARM_CATEGORY_DANGEROUS_CONTENT",
          threshold: "BLOCK_MEDIUM_AND_ABOVE",
        },
      ],
    };

    const response = await geminiClient.post(
      `projects/${PROJECT_ID}/locations/${LOCATION}/publishers/google/models/gemini-1.5-flash:generateContent`,
      requestBody
    );

    if (
      response.data &&
      response.data.candidates &&
      response.data.candidates[0]
    ) {
      const generatedText = response.data.candidates[0].content.parts[0].text;
      return generatedText.trim();
    } else {
      throw new Error("Gemini API 응답 형식이 올바르지 않습니다.");
    }
  } catch (error) {
    console.error("Gemini API 오류:", error);

    // 오류 발생 시 기본 응답
    const fallbackResponses = {
      elderly: "아, 그렇구나. 나도 그런 적이 있어. 천천히 이야기해보자.",
      grandchild: "할머니/할아버지, 정말 대단해요! 저도 그런 때가 있어요.",
      counselor: "그런 마음이 드는 것이 당연합니다. 천천히 이야기해보세요.",
      volunteer: "정말 고생이 많으셨어요. 언제든지 이야기해주세요.",
    };

    return fallbackResponses[persona] || fallbackResponses.elderly;
  }
};

// 음성 메시지 처리 (실제로는 STT API 사용)
export const processVoiceMessage = async (audioUri) => {
  // 실제로는 Google Cloud Speech-to-Text API 사용
  // 지금은 더미 응답으로 테스트
  return "안녕하세요. 오늘 기분이 어떠세요?";
};

export default {
  generateResponse,
  processVoiceMessage,
};
