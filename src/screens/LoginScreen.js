import React from "react";
import { View, StyleSheet, SafeAreaView } from "react-native";
import { SeniorText, SeniorButton } from "../components";

const LoginScreen = ({ navigation }) => {
  const handleStart = () => {
    // 페르소나 선택 페이지로 이동
    navigation.navigate("Persona");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* 앱 제목 */}
        <View style={styles.titleContainer}>
          <SeniorText size="xxlarge" weight="bold" color="#007AFF">
            마음터, 도란도란
          </SeniorText>
          <SeniorText size="large" color="#666666" style={styles.subtitle}>
            함께 이야기해요
          </SeniorText>
        </View>

        {/* 앱 설명 */}
        <View style={styles.descriptionContainer}>
          <SeniorText size="medium" color="#333333" style={styles.description}>
            언제든지 이야기할 수 있는{"\n"}
            따뜻한 친구가 되어드릴게요
          </SeniorText>
        </View>

        {/* 시작 버튼 */}
        <View style={styles.buttonContainer}>
          <SeniorButton
            title="시작하기"
            onPress={handleStart}
            size="large"
            color="#007AFF"
            style={styles.startButton}
          />
        </View>

        {/* 도움말 */}
        <View style={styles.helpContainer}>
          <SeniorText size="small" color="#999999">
            음성으로 대화하거나 터치로 조작할 수 있습니다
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
    justifyContent: "center",
  },
  titleContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  subtitle: {
    marginTop: 8,
  },
  descriptionContainer: {
    alignItems: "center",
    marginBottom: 60,
  },
  description: {
    textAlign: "center",
    lineHeight: 28,
  },
  buttonContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  startButton: {
    minWidth: 200,
  },
  helpContainer: {
    alignItems: "center",
  },
});

export default LoginScreen;
