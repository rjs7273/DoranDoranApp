import React, { useState } from "react";
import { TouchableOpacity, View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const VoiceButton = ({
  onPress,
  isRecording = false,
  size = "large",
  color = "#FF3B30",
  disabled = false,
  style,
}) => {
  const buttonSize = size === "large" ? 80 : size === "medium" ? 60 : 40;

  return (
    <TouchableOpacity
      style={[
        styles.container,
        {
          width: buttonSize,
          height: buttonSize,
          borderRadius: buttonSize / 2,
          backgroundColor: disabled
            ? "#CCCCCC"
            : isRecording
            ? color
            : "#007AFF",
        },
        style,
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <Ionicons
        name={isRecording ? "stop" : "mic"}
        size={buttonSize * 0.4}
        color="#FFFFFF"
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
});

export default VoiceButton;
