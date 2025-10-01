// src/components/InputField.tsx
import React from "react";
import { TextInput, StyleSheet } from "react-native";

const InputField = ({ placeholder, secureTextEntry, onChangeText }: any) => (
  <TextInput
    style={styles.input}
    placeholder={placeholder}
    secureTextEntry={secureTextEntry}
    onChangeText={onChangeText}
  />
);

const styles = StyleSheet.create({
  input: {
    width: "100%",
    padding: 10,
    marginVertical: 8,
    borderColor: "#6200ee",
    borderWidth: 1,
    borderRadius: 5,
    backgroundColor: "#f9f9f9",
  },
});

export default InputField;
