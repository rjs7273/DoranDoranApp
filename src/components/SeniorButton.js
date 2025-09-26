import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

const SeniorButton = ({
  title,
  onPress,
  size = "large",
  color = "#007AFF",
  backgroundColor = "#007AFF",
  textColor = "#FFFFFF",
  disabled = false,
  style,
  ...props
}) => {
  const buttonStyle = [
    styles.base,
    styles[size],
    { backgroundColor: disabled ? "#CCCCCC" : backgroundColor },
    style,
  ];

  const textStyle = [
    styles.text,
    styles[`${size}Text`],
    { color: disabled ? "#999999" : textColor },
  ];

  return (
    <TouchableOpacity
      style={buttonStyle}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
      {...props}
    >
      <Text style={textStyle}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 32,
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  small: {
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  medium: {
    paddingVertical: 14,
    paddingHorizontal: 28,
  },
  large: {
    paddingVertical: 16,
    paddingHorizontal: 32,
  },
  xlarge: {
    paddingVertical: 18,
    paddingHorizontal: 36,
  },
  text: {
    fontWeight: "bold",
    textAlign: "center",
  },
  smallText: {
    fontSize: 16,
  },
  mediumText: {
    fontSize: 18,
  },
  largeText: {
    fontSize: 20,
  },
  xlargeText: {
    fontSize: 22,
  },
});

export default SeniorButton;
