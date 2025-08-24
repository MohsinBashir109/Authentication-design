import { StyleSheet, Text, View } from 'react-native';

import AuthNavigation from '../navigation/AuthNavigation';
import AuthWrapper from '../MycomponentsScreeen/AuthWrapper';
import React from 'react';

const Vitals = () => {
  return (
    <View style={styles.container}>
      <AuthWrapper />
    </View>
  );
};

export default Vitals;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
