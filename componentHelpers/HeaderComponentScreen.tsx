import {
  Image,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { scaleHeight, scaleWidth } from '../constants/responsive';

import React from 'react';

const HeaderComponentScreen = () => {
  return (
    <View style={styles.container}>
      <Image
        resizeMode="contain"
        style={styles.image}
        source={require('../assets/images/images/img.png')}
      />
      <View style={styles.container2}>
        <Text style={styles.text}>Hello!</Text>
        <Text style={styles.text2}>Sophia !</Text>
      </View>
      <Image
        resizeMode="contain"
        style={styles.image2}
        source={require('../assets/images/images/Frame.png')}
      />
      <Image
        resizeMode="contain"
        style={styles.image3}
        source={require('../assets/images/images/Frame5.png')}
      />
    </View>
  );
};

export default HeaderComponentScreen;

const styles = StyleSheet.create({
  container: {
    paddingTop: Platform.OS == 'android' ? (StatusBar.currentHeight = 10) : 44,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scaleHeight(10),
    paddingHorizontal: scaleWidth(5),
  },
  container2: {
    flex: 1,
    backgroundColor: 'transparent',
    paddingHorizontal: 5,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  text: {
    color: '#666666',
    fontFamily: 'Montserrat-Medium',
    fontWeight: '500',
    fontSize: 12,
  },
  text2: {
    color: '#151522',
    fontFamily: 'Montserrat-Medium',
    fontWeight: '600',
    fontSize: 20,
  },
  image2: {
    width: 20,
    height: 20,
    marginHorizontal: scaleWidth(15),
    alignItems: 'center',
    justifyContent: 'center',
  },
  image3: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
