import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { scaleHeight, scaleWidth } from '../constants/responsive';

import Icon from 'react-native-vector-icons/MaterialIcons';
import React from 'react';

type progess = {
  progress: number;
  style?: ViewStyle;
};
const ProgressBarr = ({ progress, style }: progess) => {
  const color = () => {
    if (progress < 40) {
      return '#ff0000';
    } else if (progress < 70) {
      return '#ffa500';
    } else {
      return '#2ecc71';
    }
  };
  return (
    <View style={[styles.mainContainer, style]}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          width: '100%',
        }}
      >
        <Text style={styles.text}>Water Intake</Text>
        <Text style={styles.text}>0/8</Text>
      </View>
      <View style={styles.container}>
        <Text style={[styles.text2]}>{progress}%</Text>
        <View
          style={[
            styles.container2,
            { width: `${progress}%`, backgroundColor: color() },
          ]}
        ></View>
      </View>
    </View>
  );
};

export default ProgressBarr;

const styles = StyleSheet.create({
  mainContainer: {
    height: scaleHeight(60),
    // marginHorizontal: scaleWidth(30),
    backgroundColor: 'transparent',
    borderRadius: 5,
    // elevation: 5,
    marginVertical: scaleHeight(10),
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  container: {
    width: '100%',
    height: scaleHeight(15),
    backgroundColor: '#e6e6e6',
    marginVertical: scaleHeight(10),
    borderRadius: 20,
    elevation: 4,
  },
  container2: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    height: scaleHeight(15),
  },
  text: {
    textAlign: 'center',
    color: '#333333',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
  },
  text2: {
    textAlign: 'center',
    zIndex: 1,
    color: '#333333',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
  },
});
