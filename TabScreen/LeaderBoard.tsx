import { StyleSheet, Text, View } from 'react-native';

import AuthWrapper from '../MycomponentsScreeen/AuthWrapper';
import React from 'react';

const LeaderBoard = () => {
  return (
    <View style={styles.container}>
      <AuthWrapper>
        <View>
          <Text style={{ color: 'black' }}>asdasdasd</Text>
          <Text style={{ color: 'black' }}>sdsdf</Text>
        </View>
      </AuthWrapper>
    </View>
  );
};

export default LeaderBoard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
