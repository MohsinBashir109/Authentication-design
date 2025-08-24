import { StyleSheet, TextInput, ViewStyle } from 'react-native';

import React from 'react';

type InputField = {
  placeHolder?: string;
  value?: string;
  onChangeText?: any;
  styleContainer?: ViewStyle;
  keyboardType?: any;
  secureTextEntry?: any;
};
export default function TextInputField({
  placeHolder,
  value,
  onChangeText,
  styleContainer,
  keyboardType,
  secureTextEntry,
}: InputField) {
  return (
    <TextInput
      style={[styleContainer]}
      placeholder={placeHolder}
      value={value}
      onChangeText={onChangeText}
      placeholderTextColor="#666666"
      keyboardType={keyboardType}
      secureTextEntry={secureTextEntry}
    />
  );
}
