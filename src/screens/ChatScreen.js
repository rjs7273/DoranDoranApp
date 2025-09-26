import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from "react-native";
import { SeniorText, VoiceButton, LoadingSpinner } from "../components";
import { useVoice } from "../hooks/useVoice";
import { aiService } from "../services/aiService";
import { conversationService } from "../services/supabaseClient";

const ChatScreen = ({ route }) => {
  const { persona } = route.params;
  const {
    isRecording,
    startRecording,
    stopRecording,
    processRecording,
    speak,
  } = useVoice();

  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // 대화 저장 함수
  const saveConversation = async (userMessage, aiResponse, persona) => {
    try {
      await conversationService.saveConversation({
        user_id: "550e8400-e29b-41d4-a716-446655440000", // 실제로는 로그인한 사용자 ID
        persona: persona,
        user_message: userMessage,
        ai_response: aiResponse,
      });
    } catch (error) {
      console.error("대화 저장 실패:", error);
    }
  };

  const personaNames = {
    elderly: "동년배 친구",
    grandchild: "손자/손녀",
    counselor: "상담사",
    volunteer: "자원봉사자",
  };

  // 초기 인사말
  useEffect(() => {
    const welcomeMessage = {
      id: 1,
      text: "안녕하세요! 무엇을 도와드릴까요?",
      isUser: false,
      timestamp: new Date(),
    };
    setMessages([welcomeMessage]);

    // 음성으로 인사말 재생
    speak("안녕하세요! 무엇을 도와드릴까요?");
  }, []);

  const handleVoicePress = async () => {
    if (isRecording) {
      // 녹음 중지
      const audioUri = await stopRecording();
      if (audioUri) {
        await processVoiceMessage(audioUri);
      }
    } else {
      // 녹음 시작
      await startRecording();
    }
  };

  const processVoiceMessage = async (audioUri) => {
    setIsLoading(true);

    try {
      // STT API 호출 (오디오 파일 URI를 직접 전달)
      const userMessage = await processRecording(audioUri);

      // 사용자 메시지 추가
      const newUserMessage = {
        id: Date.now(),
        text: userMessage,
        isUser: true,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, newUserMessage]);

      // AI 응답 생성 (STT 결과를 Gemini API에 전달)
      const aiResponse = await aiService.generateResponse(
        userMessage, // STT 결과 텍스트
        persona,
        messages // 기존 대화 히스토리 전달
      );

      // AI 응답 추가
      const newAiMessage = {
        id: Date.now() + 1,
        text: aiResponse,
        isUser: false,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, newAiMessage]);

      // 대화를 데이터베이스에 저장
      await saveConversation(userMessage, aiResponse, persona);

      // AI 응답을 음성으로 재생
      speak(aiResponse);
    } catch (error) {
      console.error("음성 처리 실패:", error);
      Alert.alert("오류", "음성 인식에 실패했습니다. 다시 시도해주세요.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* 헤더 */}
        <View style={styles.header}>
          <SeniorText size="large" weight="bold" color="#007AFF">
            {personaNames[persona]}와 대화중
          </SeniorText>
        </View>

        {/* 대화 영역 */}
        <ScrollView
          style={styles.chatArea}
          showsVerticalScrollIndicator={false}
        >
          {messages.map((message) => (
            <View
              key={message.id}
              style={[
                styles.messageContainer,
                message.isUser ? styles.userMessage : styles.aiMessage,
              ]}
            >
              <SeniorText
                size="medium"
                color={message.isUser ? "#FFFFFF" : "#333333"}
                style={styles.messageText}
              >
                {message.text}
              </SeniorText>
            </View>
          ))}

          {isLoading && (
            <View style={styles.loadingContainer}>
              <LoadingSpinner message="응답을 생성하고 있습니다..." />
            </View>
          )}
        </ScrollView>

        {/* 음성 버튼 */}
        <View style={styles.voiceContainer}>
          <VoiceButton
            onPress={handleVoicePress}
            isRecording={isRecording}
            size="large"
            color={isRecording ? "#FF3B30" : "#007AFF"}
          />
          <SeniorText size="small" color="#666666" style={styles.voiceText}>
            {isRecording ? "말씀해주세요..." : "버튼을 눌러서 말씀해주세요"}
          </SeniorText>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  header: {
    alignItems: "center",
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5E5",
  },
  chatArea: {
    flex: 1,
    paddingVertical: 20,
  },
  messageContainer: {
    marginVertical: 8,
    padding: 16,
    borderRadius: 16,
    maxWidth: "80%",
  },
  userMessage: {
    backgroundColor: "#007AFF",
    alignSelf: "flex-end",
  },
  aiMessage: {
    backgroundColor: "#FFFFFF",
    alignSelf: "flex-start",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  messageText: {
    textAlign: "left",
    lineHeight: 24,
  },
  loadingContainer: {
    alignItems: "center",
    paddingVertical: 20,
  },
  voiceContainer: {
    alignItems: "center",
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: "#E5E5E5",
  },
  voiceText: {
    marginTop: 16,
    lineHeight: 20,
  },
});

export default ChatScreen;
