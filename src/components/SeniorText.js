import React from 'react';
import { Text, StyleSheet } from 'react-native';

const SeniorText = ({
  children,
  size = 'large',
  color = '#333333',
  weight = 'normal',
  style,
  ...props
}) => {
  const textStyle = [
    styles.base,
    styles[size],
    { color, fontWeight: weight },
    style
  ];

  return (
    <Text style={textStyle} {...props}>
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  base: {
    textAlign: 'center',
    lineHeight: 1.5,
  },
  small: {
    fontSize: 16,
  },
  medium: {
    fontSize: 20,
  },
  large: {
    fontSize: 24,
  },
  xlarge: {
    fontSize: 28,
  },
  xxlarge: {
    fontSize: 32,
  },
});

export default SeniorText;
