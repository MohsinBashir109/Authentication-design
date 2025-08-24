import {
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, { useState } from 'react';

import ModelComponent from './ModelComponent';
import gridData from '../constants/DataGrid';

const GridComponent = ({ onPressModal }: any) => {
  return (
    <View>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {gridData.map((item: any) => (
          <Pressable
            key={item.id}
            style={styles.gridItem}
            onPress={onPressModal}
          >
            <View style={styles.gridItem}>
              <Text style={styles.text}>{item.id}</Text>
              <ImageBackground
                resizeMode="contain"
                style={styles.imageBackground}
                source={require('../assets/images/images/grid.png')}
              />
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
};

export default GridComponent;

const styles = StyleSheet.create({
  scrollContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  gridItem: {
    flexBasis: '30%',
    marginBottom: 20,
    alignItems: 'center',
    justifyContent: 'center',
    // backgroundColor: 'pink',
  },
  imageBackground: {
    width: 65,
    height: 65,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    // backgroundColor: 'yellow',
    // marginBottom: 20,
  },

  text: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    zIndex: 5,
    position: 'absolute',
    top: 21,
  },
});
