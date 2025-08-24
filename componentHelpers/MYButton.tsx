import {
  Pressable,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';

import React from 'react';

type props = {
  title?: string;
  style?: ViewStyle;
  styleText?: TextStyle;
  onPress?: any;
};

const MYButton = (props: props) => {
  return (
    <Pressable onPress={props.onPress} style={[styles.container, props.style]}>
      <Text style={[props.styleText]}>{props.title}</Text>
    </Pressable>
  );
};

export default MYButton;

const styles = StyleSheet.create({
  container: {
    borderRadius: 10,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
