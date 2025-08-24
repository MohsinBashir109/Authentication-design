import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { scaleHeight, scaleWidth } from '../constants/responsive';

import React from 'react';

const HeaderModal = ({ title, onClose }: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.textStyle}>{title}</Text>
      <Pressable onPress={onClose}>
        <Image source={require('../assets/images/images/x.png')} />
      </Pressable>
    </View>
  );
};

export default HeaderModal;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    backgroundColor: '#7590B9',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    paddingVertical: scaleHeight(15),
    paddingHorizontal: scaleWidth(15),
  },

  textStyle: {
    color: '#FBFBFB',
    fontFamily: 'Montserrat-Bold',
    fontSize: 16,
  },
});
