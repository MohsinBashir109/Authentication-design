import Challenge from '../TabScreen/Challenge';
import Home from '../TabScreen/Home';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LeaderBoard from '../TabScreen/LeaderBoard';
import MileeStone from '../TabScreen/MileeStone';
import Reward from '../TabScreen/Reward';
import TabBarDesign from '../TabScreen/TabBarDesign';
import Vitals from '../TabScreen/Vitals';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator();

const TabBar = () => {
  return (
    <Tab.Navigator
      tabBar={props => <TabBarDesign {...props} />}
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        // options={{
        //   tabBarIcon: ({ color, size, focused }) => (
        //     <Icon name="home" size={size} color={color} />
        //   ),
        // }}
      />
      <Tab.Screen
        name="LeaderBoard"
        component={LeaderBoard}
        // options={{
        //   tabBarIcon: ({ color, size, focused }) => (
        //     <Icon name="emoji-events" size={size} color={color} />
        //   ),
        // }}
      />
      <Tab.Screen
        name="Vitals"
        component={Vitals}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <Icon name="favorite" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Challenge"
        component={Challenge}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <Icon name="flag" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Reward"
        component={Reward}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <Icon
              name="featured-seasonal-and-gifts"
              size={size}
              color={color}
            />
          ),
        }}
      />
      <Tab.Screen name="MileStone" component={MileeStone} />
    </Tab.Navigator>
  );
};

export default TabBar;
