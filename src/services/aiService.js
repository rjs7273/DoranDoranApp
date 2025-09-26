import { generateResponse } from "./geminiService";
import { transcribeAudio } from "./sttService";

export const aiService = {
  // Gemini API를 사용한 응답 생성
  generateResponse: async (message, persona, conversationHistory = []) => {
    return await generateResponse(message, persona, conversationHistory);
  },

  // 실제 STT API 사용
  processVoiceMessage: async (audioUri) => {
    return await transcribeAudio(audioUri);
  },
};
