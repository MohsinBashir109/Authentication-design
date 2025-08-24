import { StyleSheet, Text, View } from 'react-native';

import AuthWrapper from '../MycomponentsScreeen/AuthWrapper';
import MYButton from '../componentHelpers/MYButton';
import React from 'react';

const MileeStone = () => {
  return (
    <View style={styles.container}>
      <AuthWrapper>
        <View>
          <MYButton />
        </View>
      </AuthWrapper>
    </View>
  );
};

export default MileeStone;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: 'yellow',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
