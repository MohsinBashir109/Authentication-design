import { Pressable, StyleSheet, Text, TextStyle, View } from 'react-native';

import React from 'react';

type props = {
  title?: string;
  styleText?: TextStyle;
};

const TextPressable = ({ title, styleText }: props) => {
  return (
    <Pressable>
      <Text style={[styleText]}>{title}</Text>
    </Pressable>
  );
};

export default TextPressable;
