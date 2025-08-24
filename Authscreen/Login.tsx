import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { scaleHeight, scaleWidth } from '../constants/responsive';

import AuthWrapper from '../MycomponentsScreeen/AuthWrapper';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import MYButton from '../componentHelpers/MYButton';
import RadiobuttonComponent from '../componentHelpers/RadiobuttonComponent';
import TextInputField from '../componentHelpers/TextInputField';
import TextPressable from '../componentHelpers/TextPressable';
import { showMessage } from 'react-native-flash-message';

const Login = ({ navigation }: any) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [radioState, setState] = useState(false);
  // const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  //   const UsernameRegex = /^[a-zA-Z0-9_]{3,15}$/;
  // const passwordRegex = /^[0-9]+$/;
  const onPressRadio = () => {
    setState(!radioState);
  };
  const onPressLogin = () => {
    // if (emailRegex.test(email) && passwordRegex.test(password)) {
    showMessage({
      message: 'Succes',
      type: 'success',
    });

    navigation.navigate('SignUp');
    console.log('press');
    // } else {
    //   showMessage({
    //     message: 'Error',
    //     type: 'warning',
    //   });
    // }
  };
  return (
    <KeyboardAwareScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <AuthWrapper
        title="Login"
        description="Enter your email and password for Login"
        isAuth={true}
      >
        <TextInputField
          placeHolder="Email"
          value={email}
          onChangeText={setEmail}
          styleContainer={styles.textInput}
        />
        <TextInputField
          placeHolder="Password"
          value={password}
          onChangeText={setPassword}
          styleContainer={styles.textInput}
          secureTextEntry={true}
        />
        <View style={styles.container3}>
          <View style={styles.container2}>
            <RadiobuttonComponent checked={radioState} onPress={onPressRadio} />
            <TextPressable title="Remember Me" styleText={styles.monMedium} />
          </View>
          <TextPressable
            title="Forgot your Password?"
            styleText={styles.monMediumBlue}
          />
        </View>

        <MYButton
          onPress={onPressLogin}
          title="Login"
          styleText={styles.textMediumPoppins}
          style={styles.buttonOrange}
        />
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text style={styles.monMediumLine}>Don’t have an account?</Text>
          <TextPressable
            title="Sign up here."
            styleText={styles.monMediumLineB}
          />
        </View>
      </AuthWrapper>
    </KeyboardAwareScrollView>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: 'yellow',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  container3: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    textAlign: 'center',
    marginVertical: scaleHeight(10),
  },
  buttonOrange: {
    backgroundColor: '#E6920A',
    borderColor: '#E6920A',
    height: 45,
    elevation: 5,
  },
  monMediumLineB: {
    color: '#3D639D',
    fontSize: 13,
    fontFamily: 'Montserrat-Medium',
    lineHeight: 100,
  },
  textMediumPoppins: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
    fontFamily: 'Poppins-Medium',
    lineHeight: 22,
  },
  monMediumLine: {
    fontSize: 13,
    fontFamily: 'Montserrat-Medium',
    lineHeight: 100,
  },
  monMedium: {
    color: '#999999',
    fontFamily: 'Montserrat-Medium',
    fontWeight: '500',
    fontSize: 12,
    marginLeft: scaleWidth(5),
  },
  monMediumBlue: {
    color: '#3D639D',
    fontFamily: 'Montserrat-Medium',
    fontWeight: '500',
    fontSize: 12,
  },
  monMediumB: {
    color: '#3D639D',
    fontFamily: 'Montserrat-Medium',
    fontWeight: '500',
    fontSize: 12,
  },
  textInput: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#E4E4E499',
    marginVertical: scaleHeight(5),
    borderRadius: 10,
    verticalAlign: 'middle',
    fontWeight: '500',
    backgroundColor: '#FFFFFF',
    height: 45,
    paddingLeft: 10,
    elevation: 5,
    color: '#666666',
  },
  view: {
    marginVertical: scaleHeight(50),
    alignItems: 'center',
    justifyContent: 'center',
  },
});
