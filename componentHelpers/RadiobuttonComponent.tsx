import { Pressable, StyleSheet, View } from 'react-native';

import Icon from 'react-native-vector-icons/MaterialIcons';
import React from 'react';

type Props = {
  onPress?: () => void;
  checked?: boolean;
};

const RadiobuttonComponent = ({ checked, onPress }: Props) => {
  return (
    <Pressable onPress={onPress}>
      <View style={styles.container}>
        {checked ? <Icon name="check" size={14} color="green" /> : null}
      </View>
    </Pressable>
  );
};

export default RadiobuttonComponent;

const styles = StyleSheet.create({
  container: {
    width: 17,
    height: 17,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#999999',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
