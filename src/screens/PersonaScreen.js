import React, { useState } from "react";
import { View, StyleSheet, SafeAreaView, ScrollView } from "react-native";
import { SeniorText, PersonaCard, SeniorButton } from "../components";
const PersonaScreen = ({ navigation }) => {
  const [selectedPersona, setSelectedPersona] = useState(null);

  const personas = [
    {
      id: "elderly",
      title: "동년배 친구",
      description: "같은 나이대의 친구처럼 편안하게 대화해요",
      icon: "people",
    },
    {
      id: "grandchild",
      title: "손자/손녀",
      description: "따뜻한 손자/손녀처럼 귀여운 말투로 대화해요",
      icon: "heart",
    },
    {
      id: "counselor",
      title: "상담사",
      description: "전문적인 조언과 위로를 제공해드려요",
      icon: "medical",
    },
    {
      id: "volunteer",
      title: "자원봉사자",
      description: "따뜻한 마음으로 듣고 위로해드려요",
      icon: "hand-left",
    },
  ];

  const handlePersonaSelect = (personaId) => {
    setSelectedPersona(personaId);
  };

  const handleContinue = () => {
    if (selectedPersona) {
      navigation.navigate("Chat", { persona: selectedPersona });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* 제목 */}
        <View style={styles.titleContainer}>
          <SeniorText size="xxlarge" weight="bold" color="#007AFF">
            누구와 대화하고 싶으신가요?
          </SeniorText>
          <SeniorText size="medium" color="#666666" style={styles.subtitle}>
            마음에 드는 친구를 선택해주세요
          </SeniorText>
        </View>

        {/* 페르소나 선택 */}
        <ScrollView
          style={styles.personaContainer}
          showsVerticalScrollIndicator={false}
        >
          {personas.map((persona) => (
            <PersonaCard
              key={persona.id}
              title={persona.title}
              description={persona.description}
              icon={persona.icon}
              selected={selectedPersona === persona.id}
              onPress={() => handlePersonaSelect(persona.id)}
            />
          ))}
        </ScrollView>

        {/* 계속하기 버튼 */}
        <View style={styles.buttonContainer}>
          <SeniorButton
            title="계속하기"
            onPress={handleContinue}
            size="large"
            color="#007AFF"
            disabled={!selectedPersona}
            style={styles.continueButton}
          />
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
  titleContainer: {
    alignItems: "center",
    marginBottom: 30,
    paddingTop: 20,
  },
  subtitle: {
    marginTop: 8,
  },
  personaContainer: {
    flex: 1,
    marginBottom: 20,
  },
  buttonContainer: {
    alignItems: "center",
    paddingBottom: 20,
  },
  continueButton: {
    minWidth: 200,
  },
});

export default PersonaScreen;
