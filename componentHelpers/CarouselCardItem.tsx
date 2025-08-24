import {
  Dimensions,
  ImageBackground,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { scaleHeight, scaleWidth } from '../constants/responsive';

import MYButton from './MYButton';
import React from 'react';

type props = {
  item?: any;
};
const width = Dimensions.get('window').width;
const CarouselCardItem = ({ item }: props) => {
  // console.log(item);
  return (
    <View style={[styles.mainContainer, { width: width - 30 }]}>
      <ImageBackground
        resizeMode="contain"
        source={item?.source}
        style={styles.mainContainer}
      >
        <View style={styles.container}>
          <Text
            style={[
              styles.textTitle,
              { color: item.id % 2 == 0 ? '#FFFFFF' : '#222222' },
            ]}
          >
            {item?.title}
          </Text>
          <Text
            style={[
              styles.textDes,
              { color: item.id % 2 == 0 ? '#FFFFFF' : '#222222' },
            ]}
          >
            {item?.description}
          </Text>
          <MYButton
            title="Enroll Now"
            style={styles.button}
            styleText={styles.textButton}
          />
        </View>
      </ImageBackground>
    </View>
  );
};

export default CarouselCardItem;

const styles = StyleSheet.create({
  mainContainer: {
    borderRadius: 20,
    overflow: 'hidden',
    // paddingHorizontal: scaleWidth(10),
    height: scaleHeight(150),
    // backgroundColor: 'pink',2s
  },
  textTitle: {
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
  },
  textDes: {
    fontSize: 14,
    fontWeight: '600',
  },
  container: {
    // backgroundColor: 'pink',
    width: '58%',
    paddingHorizontal: scaleWidth(20),
    paddingVertical: scaleHeight(20),
  },

  button: {
    width: '70%',
    backgroundColor: '#FFFFFF',
    height: scaleHeight(40),
    borderColor: '#fff',
    elevation: 5,
    marginTop: 5,
  },
  textButton: {
    color: '#3D639D',
    fontSize: 14,
    fontFamily: 'Montserrat-Bold',
  },
});
