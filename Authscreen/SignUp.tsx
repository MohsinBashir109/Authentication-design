import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import { scaleHeight, scaleWidth } from '../constants/responsive';

import AuthWrapper from '../MycomponentsScreeen/AuthWrapper';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import MYButton from '../componentHelpers/MYButton';
import RadiobuttonComponent from '../componentHelpers/RadiobuttonComponent';
import TextInputField from '../componentHelpers/TextInputField';

const SignUp = ({ navigation }: any) => {
  const onPressSignUp = () => {
    navigation.navigate('TabBar', {
      screen: 'Home',
    });
  };
  const [radioState, setState] = useState(false);
  const onPressChecked = () => {
    setState(!radioState);
  };
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  return (
    <KeyboardAwareScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <AuthWrapper
        title="Sign Up"
        description="Get started your MyLera Journey with us!"
        isAuth={true}
      >
        <TextInputField
          placeHolder="Username"
          value={email}
          onChangeText={setEmail}
          styleContainer={styles.textInput}
        />
        <TextInputField
          placeHolder="Email"
          value={password}
          onChangeText={setPassword}
          styleContainer={styles.textInput}
          secureTextEntry={true}
        />
        <TextInputField
          placeHolder="New Password"
          value={password}
          onChangeText={setPassword}
          styleContainer={styles.textInput}
          secureTextEntry={true}
        />
        <TextInputField
          placeHolder="Confirm New Password"
          value={password}
          onChangeText={setPassword}
          styleContainer={styles.textInput}
          secureTextEntry={true}
        />
        <Text style={styles.monMedium}>
          Sign up using a valid email address. This will be used for creating
          your MyLera Account.
        </Text>
        <View style={styles.container2}>
          <RadiobuttonComponent checked={radioState} onPress={onPressChecked} />
          <Text style={styles.monMediumL}>Terms & Agreements</Text>
        </View>

        <MYButton
          styleText={{ color: '#FFFFFF', lineHeight: 22 }}
          title="Sign up"
          style={styles.buttonOrange}
          onPress={onPressSignUp}
        />
        <MYButton
          styleText={{ color: '#3D639D', lineHeight: 22 }}
          title="Go Back To Login"
          style={styles.buttonWhite}
        />
      </AuthWrapper>
    </KeyboardAwareScrollView>
  );
};

export default SignUp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: 'yellow',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container2: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    width: 335,
    marginVertical: scaleHeight(10),
  },

  monMediumL: {
    marginLeft: scaleWidth(5),
    color: '#666666',
    fontFamily: 'Montserrat-Medium',
    fontSize: 12,
  },
  buttonOrange: {
    borderColor: '#E6920A',
    backgroundColor: '#E6920A',
    elevation: 5,
    height: 45,
  },
  buttonWhite: {
    borderColor: '#FFF',
    backgroundColor: '#FFF',
    elevation: 5,
    height: 45,
    marginVertical: scaleHeight(10),
  },
  monMedium: {
    // marginVertical: '5%',
    color: '#666666',
    fontFamily: 'Montserrat-Medium',
    fontSize: 12,
    textAlign: 'justify',
    marginVertical: scaleHeight(10),
    // textAlign: 'left',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#E4E4E499',
    marginVertical: scaleHeight(5),
    borderRadius: 10,
    verticalAlign: 'middle',
    fontWeight: '500',
    backgroundColor: '#FFFFFF',
    height: 45,
    paddingLeft: scaleWidth(10),
    elevation: 5,
  },
});
