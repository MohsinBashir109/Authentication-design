import {
  Image,
  ImageBackground,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { scaleHeight, scaleWidth } from '../constants/responsive';

import HeaderModal from './HeaderModal';
import React from 'react';

const ModelComponent = ({ modelState, OnRequestClose }: any) => {
  return (
    <View>
      <Modal
        animationType="fade"
        visible={modelState}
        transparent={true}
        navigationBarTranslucent={true}
        statusBarTranslucent={true}
        presentationStyle="overFullScreen"
      >
        <Pressable style={styles.centeredView} onPress={OnRequestClose}>
          <Pressable>
            <View style={styles.modalView}>
              <HeaderModal title={'Task Details'} onClose={OnRequestClose} />
              <Image
                style={styles.image}
                resizeMode="contain"
                source={require('../assets/images/images/upload.png')}
              />
              <View style={styles.container2}>
                <Text style={styles.textStyleInner2}>All Done!</Text>
                <Text style={styles.textStyle2}>Your tasks are completed.</Text>
                <View style={styles.innerContainer}>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'center',
                      alignItems: 'center',
                      marginVertical: 5,
                    }}
                  >
                    <Image
                      style={styles.image2}
                      resizeMode="contain"
                      source={require('../assets/images/images/Vector2.png')}
                    />
                    <Text style={styles.textStyleInner}>12 days</Text>
                  </View>

                  <Text style={styles.textStyle2}>300 Points Earned</Text>
                </View>
              </View>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
};

export default ModelComponent;

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    width: '100%',
    backgroundColor: 'rgba(0,0,0,0.8)',
    paddingHorizontal: scaleWidth(10),
  },
  image: {
    position: 'absolute',
    width: 50,
    height: 60,
    zIndex: 1111,
    top: 72,
    elevation: 2,
  },
  image2: {
    width: 20,
    height: 10,
    alignItems: 'center',
  },
  textStyle2: {
    fontSize: 12,
    color: '#FFFFFF',
    fontFamily: 'Inter-Bold',
    paddingLeft: 2,
    fontWeight: '700',
  },

  container2: {
    backgroundColor: '#7590B9',
    width: '80%',
    height: scaleHeight(150),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 15,
    paddingHorizontal: scaleWidth(20),
    elevation: 5,
  },
  innerContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modalView: {
    width: '100%',
    height: scaleHeight(270),
    backgroundColor: 'white',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 15,
    paddingBottom: scaleHeight(15),
  },

  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },

  textStyleInner: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
    fontFamily: 'Montserrat-Bold',
  },
  textStyleInner2: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
    fontFamily: 'Montserrat-Bold',
    marginVertical: 5,
  },
});
