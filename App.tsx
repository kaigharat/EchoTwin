import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack';
import { Easing } from 'react-native';
import { ThemeProvider } from './components/ThemeContext';
import { UserProvider } from './components/UserContext';

import SplashScreen from './components/screens/SplashScreen';
import LoginScreen from './components/screens/LoginScreen';
import HomeScreen from './components/screens/HomeScreen';
import RecordingScreen from './components/screens/RecordingScreen';
import ProcessingScreen from './components/screens/ProcessingScreen';
import SummaryScreen from './components/screens/SummaryScreen';
import MemoryBankScreen from './components/screens/MemoryBankScreen';
import ProfileScreen from './components/screens/ProfileScreen';
import AnalyticsScreen from './components/screens/AnalyticsScreen';
import SearchScreen from './components/screens/SearchScreen';
import SettingsScreen from './components/screens/SettingsScreen';
import AboutScreen from './components/screens/AboutScreen';
import GamificationScreen from './components/screens/GamificationScreen';

const Stack = createStackNavigator();

// Custom transition configuration for smooth animations
const transitionConfig = {
  transitionSpec: {
    open: {
      animation: 'timing' as const,
      config: {
        duration: 300,
        easing: Easing.out(Easing.poly(4)),
      },
    },
    close: {
      animation: 'timing' as const,
      config: {
        duration: 300,
        easing: Easing.in(Easing.poly(4)),
      },
    },
  },
  cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
};

export default function App() {
  return (
    <UserProvider>
      <ThemeProvider>
        <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Splash"
          screenOptions={{
            headerShown: false,
            ...transitionConfig,
          }}
        >
          <Stack.Screen
            name="Splash"
            component={SplashScreen}
            options={{
              cardStyleInterpolator: CardStyleInterpolators.forFadeFromBottomAndroid,
            }}
          />
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{
              gestureEnabled: true,
              gestureDirection: 'horizontal',
            }}
          />
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{
              gestureEnabled: true,
              gestureDirection: 'horizontal',
            }}
          />
          <Stack.Screen
            name="Recording"
            component={RecordingScreen}
            options={{
              gestureEnabled: true,
              gestureDirection: 'horizontal',
            }}
          />
          <Stack.Screen
            name="Processing"
            component={ProcessingScreen}
            options={{
              gestureEnabled: false, // Disable swipe back during processing
            }}
          />
          <Stack.Screen
            name="Summary"
            component={SummaryScreen}
            options={{
              gestureEnabled: true,
              gestureDirection: 'horizontal',
            }}
          />
          <Stack.Screen
            name="MemoryBank"
            component={MemoryBankScreen}
            options={{
              gestureEnabled: true,
              gestureDirection: 'horizontal',
            }}
          />
          <Stack.Screen
            name="Profile"
            component={ProfileScreen}
            options={{
              gestureEnabled: true,
              gestureDirection: 'horizontal',
            }}
          />
          <Stack.Screen
            name="Analytics"
            component={AnalyticsScreen}
            options={{
              gestureEnabled: true,
              gestureDirection: 'horizontal',
            }}
          />
          <Stack.Screen
            name="Search"
            component={SearchScreen}
            options={{
              gestureEnabled: true,
              gestureDirection: 'horizontal',
            }}
          />
          <Stack.Screen
            name="Settings"
            component={SettingsScreen}
            options={{
              gestureEnabled: true,
              gestureDirection: 'horizontal',
            }}
          />
          <Stack.Screen
            name="About"
            component={AboutScreen}
            options={{
              gestureEnabled: true,
              gestureDirection: 'horizontal',
            }}
          />
          <Stack.Screen
            name="Gamification"
            component={GamificationScreen}
            options={{
              gestureEnabled: true,
              gestureDirection: 'horizontal',
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </ThemeProvider>
    </UserProvider>
  );
}
