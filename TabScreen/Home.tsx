import { FlatList, StyleSheet, View, useWindowDimensions } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';

import AuthWrapper from '../MycomponentsScreeen/AuthWrapper';
import CarouselCardItem from '../componentHelpers/CarouselCardItem';
import GridComponent from '../componentHelpers/GridComponent';
import HeaderComponentScreen from '../componentHelpers/HeaderComponentScreen';
import ModelComponent from '../componentHelpers/ModelComponent';
import ProgressBarr from '../componentHelpers/ProgressBarr';
import imageData from '../constants/ImageData';

const Home = () => {
  const dataLength = imageData.length;
  console?.log('----------------------------comonentRenders');

  const flatListRef = useRef<any>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  useEffect(() => {
    console?.log('--------------------useEffect');
    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % dataLength;
      setCurrentIndex(nextIndex);

      flatListRef.current.scrollToIndex({
        index: nextIndex,
      });
    }, 3000);
    console?.log('=================================', interval);

    return () => clearInterval(interval);
  }, [currentIndex, dataLength]);

  const { width } = useWindowDimensions();
  const [progress, setProgrees] = useState(0);
  // const progressHandler = () => {
  //   if (progress < 100) {
  //     setProgrees(progress + 20);
  //   }
  // };
  // const progressHandlerReset = () => {
  //   setProgrees(0);
  // };
  const [modalState, setModelState] = useState(false);
  const onPressModal = () => {
    setModelState(true);
    // console.log('press');
    // console.log(modalState);
  };
  const onClose = () => {
    setModelState(!modalState);
  };

  return (
    <AuthWrapper>
      <View>
        <HeaderComponentScreen />
      </View>
      <View

      // style={{ paddingHorizontal: scaleWidth(20), backgroundColor: 'blue' }}
      >
        <FlatList
          ref={flatListRef}
          data={imageData}
          pagingEnabled
          horizontal
          snapToInterval={width - 25}
          renderItem={({ item }) => <CarouselCardItem item={item} />}
          showsHorizontalScrollIndicator={false}
          decelerationRate="fast"
        />
      </View>

      <ProgressBarr progress={progress} />
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          // backgroundColor: 'pink',
        }}
      >
        <GridComponent onPressModal={onPressModal} />
      </View>
      <ModelComponent modelState={modalState} OnRequestClose={onClose} />
    </AuthWrapper>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    // backgroundColor: 'pink',
    height: 150,
    width: 320,
  },
  // container2: {
  //   backgroundColor: 'pink',
  //   width: 320,
  // },
});
