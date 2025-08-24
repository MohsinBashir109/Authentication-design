import { Platform, StatusBar } from 'react-native';

import AuthNavigation from './navigation/AuthNavigation';
import FlashMessage from 'react-native-flash-message';
import { NavigationContainer } from '@react-navigation/native';
import TabBar from './navigation/TabBar';
/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const MyStack = createNativeStackNavigator();
function App() {
  return (
    <NavigationContainer>
      <StatusBar
        barStyle="light-content"
        translucent={true}
        backgroundColor="transparent"

        // hidden={true}
      />

      <MyStack.Navigator
        initialRouteName="AuthNavigation"
        screenOptions={{
          headerShown: false,
        }}
      >
        <MyStack.Screen name="AuthNavigation" component={AuthNavigation} />
        <MyStack.Screen name="TabBar" component={TabBar} />
      </MyStack.Navigator>
      <FlashMessage
        position={'top'}
        floating={true}
        statusBarHeight={
          Platform.OS === 'android' ? (StatusBar.currentHeight = 44) : 44
        }
      />
    </NavigationContainer>
  );
}

export default App;
