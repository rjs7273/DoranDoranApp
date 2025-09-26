import React from "react";
import { TouchableOpacity, View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import SeniorText from "./SeniorText";

const PersonaCard = ({
  title,
  description,
  icon,
  onPress,
  selected = false,
  style,
}) => {
  return (
    <TouchableOpacity
      style={[styles.container, selected && styles.selected, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.iconContainer}>
        <Ionicons
          name={icon}
          size={40}
          color={selected ? "#007AFF" : "#666666"}
        />
      </View>

      <View style={styles.textContainer}>
        <SeniorText
          size="large"
          weight="bold"
          color={selected ? "#007AFF" : "#333333"}
        >
          {title}
        </SeniorText>
        <SeniorText size="medium" color="#666666" style={styles.description}>
          {description}
        </SeniorText>
      </View>

      {selected && (
        <View style={styles.checkmark}>
          <Ionicons name="checkmark-circle" size={24} color="#007AFF" />
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 2,
    borderColor: "transparent",
  },
  selected: {
    borderColor: "#007AFF",
    backgroundColor: "#F0F8FF",
  },
  iconContainer: {
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  description: {
    marginTop: 4,
    lineHeight: 24,
  },
  checkmark: {
    marginLeft: 12,
  },
});

export default PersonaCard;
