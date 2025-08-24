import { Image, StyleSheet, View } from 'react-native';
import { PlatformPressable, Text } from '@react-navigation/elements';
import { useLinkBuilder, useTheme } from '@react-navigation/native';

import Home from './Home';
import LinearGradient from 'react-native-linear-gradient';
import React from 'react';

// Map each route name to its icon
const icons: Record<string, any> = {
  Home: require('../assets/icons/home.png'),
  Challenge: require('../assets/icons/flag.png'),
  Reward: require('../assets/icons/reward.png'),
  LeaderBoard: require('../assets/icons/trophy.png'),
  Vitals: require('../assets/icons/vitals.png'),
  MileStone: require('../assets/icons/vitals.png'),
};

const TabBarDesign = ({ state, descriptors, navigation }: any) => {
  const { buildHref } = useLinkBuilder();

  return (
    <View style={styles.container}>
      {state.routes.map((route: any, index: number) => {
        const { options } = descriptors[route.key];

        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        const iconSource = icons[route.name];

        return (
          <PlatformPressable
            key={route.key}
            href={buildHref(route.name, route.params)}
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarButtonTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={[styles.tabButton, isFocused && styles.activeTab]}
          >
            {iconSource && (
              <View style={isFocused ? styles.activeColor : null}>
                <Image
                  resizeMode="contain"
                  source={iconSource}
                  style={{
                    width: 20,
                    height: 18,
                    tintColor: isFocused ? '#FFFFFF' : '#6B7280',
                  }}
                />
              </View>
            )}
            <Text
              style={{
                color: isFocused ? '#3D84F6' : '#6B7280',
                marginTop: 4,
                fontSize: 10,
              }}
            >
              {label}
            </Text>
          </PlatformPressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: 80,
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#FFFFFF',
    elevation: 5,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeTab: {
    backgroundColor: '#e6f0ff', // active tab background
  },
  activeColor: {
    backgroundColor: '#3D84F6',
    width: 60,
    height: 60,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
});

export default TabBarDesign;
