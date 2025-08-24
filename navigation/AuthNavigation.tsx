import { Text, View } from 'react-native';

import Login from '../Authscreen/Login';
import React from 'react';
import SignUp from '../Authscreen/SignUp';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const MyStack = createNativeStackNavigator();
const AuthNavigation = () => {
  return (
    <MyStack.Navigator screenOptions={{ headerShown: false }}>
      <MyStack.Screen name="Login" component={Login} />
      <MyStack.Screen name="SignUp" component={SignUp} />
    </MyStack.Navigator>
  );
};

export default AuthNavigation;
