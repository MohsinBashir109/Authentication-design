import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import { scaleHeight, scaleWidth } from '../constants/responsive';

import { Image } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

type props = {
  title?: string;
  description?: string;
  children?: any;
  isAuth?: boolean;
};

const AuthWrapper = (props: props) => {
  return (
    <View style={styles.container}>
      <ImageBackground
        style={styles.backGround}
        source={require('../assets/images/background/iphone14promax_20.jpg')}
      >
        <SafeAreaView style={styles.SafeAreaView}>
          {props.isAuth ? (
            <View>
              <Image
                style={styles.image}
                source={require('../assets/images/images/1.png')}
                resizeMode="contain"
              />
              <Text
                style={{
                  fontSize: 28,
                  fontWeight: '600',
                  // marginVertical: scaleHeight(10),
                  fontFamily: 'Montserrat-Bold',
                  color: '#151522',
                }}
              >
                {props.title}
              </Text>
              <Text
                style={{
                  fontSize: 15,
                  fontWeight: '400',
                  fontFamily: 'Poppins-Regular',
                  color: '#666666',
                  marginBottom: 20,
                }}
              >
                {props.description}
              </Text>
              {props.children}
            </View>
          ) : (
            <View style={{ flex: 1 }}>{props.children}</View>
          )}
        </SafeAreaView>
      </ImageBackground>
    </View>
  );
};

export default AuthWrapper;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backGround: {
    flex: 1,
  },
  SafeAreaView: {
    paddingHorizontal: scaleWidth(15),
    flex: 1,
  },
  image: {
    marginTop: '30%',
  },
});
