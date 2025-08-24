import { StyleSheet, Text, View } from 'react-native';

import AuthWrapper from '../MycomponentsScreeen/AuthWrapper';
import React from 'react';

const Reward = () => {
  return (
    <View style={styles.container}>
      <AuthWrapper />
    </View>
  );
};

export default Reward;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
