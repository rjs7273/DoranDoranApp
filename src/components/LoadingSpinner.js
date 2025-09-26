import React from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import SeniorText from "./SeniorText";

const LoadingSpinner = ({
  message = "잠시만 기다려주세요...",
  size = "large",
  color = "#007AFF",
}) => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size={size} color={color} />
      <SeniorText size="medium" color="#666666" style={styles.message}>
        {message}
      </SeniorText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  message: {
    marginTop: 16,
  },
});

export default LoadingSpinner;
