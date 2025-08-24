import { StyleSheet, Text, View } from 'react-native';

import AuthWrapper from '../MycomponentsScreeen/AuthWrapper';
import React from 'react';

const Challenge = () => {
  return (
    <View style={styles.container}>
      <AuthWrapper>
        <View>
          <Text style={{ color: 'black' }}>mohsin</Text>
        </View>
      </AuthWrapper>
    </View>
  );
};

export default Challenge;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
