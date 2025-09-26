import React from "react";
import { View, StyleSheet, SafeAreaView } from "react-native";
import { SeniorText, VoiceButton } from "../components";

const ChatScreen = ({ route }) => {
  const { persona } = route.params;

  const personaNames = {
    elderly: "동년배 친구",
    grandchild: "손자/손녀",
    counselor: "상담사",
    volunteer: "자원봉사자",
  };

  const handleVoicePress = () => {
    // 음성 기능 구현 예정
    console.log("음성 버튼 눌림");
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
        <View style={styles.chatArea}>
          <SeniorText size="medium" color="#666666" style={styles.welcomeText}>
            안녕하세요! 무엇을 도와드릴까요?
          </SeniorText>
        </View>

        {/* 음성 버튼 */}
        <View style={styles.voiceContainer}>
          <VoiceButton
            onPress={handleVoicePress}
            size="large"
            color="#FF3B30"
          />
          <SeniorText size="small" color="#666666" style={styles.voiceText}>
            버튼을 눌러서 말씀해주세요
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
    justifyContent: "center",
    alignItems: "center",
  },
  welcomeText: {
    textAlign: "center",
  },
  voiceContainer: {
    alignItems: "center",
    paddingVertical: 40,
  },
  voiceText: {
    marginTop: 16,
  },
});

export default ChatScreen;
