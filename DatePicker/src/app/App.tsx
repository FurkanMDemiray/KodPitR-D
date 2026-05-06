import React from 'react';
import {
  StatusBar,
  useColorScheme,
  Text,
  View,
  StyleSheet,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import NativeDate from './(tabs)/native-date';
import DateTime from './(tabs)/datetime';
import ModalDate from './(tabs)/modal-date';
import CustomPicker from './(tabs)/custom-picker';
import { LanguageProvider } from './LanguageContext';

const Tab = createBottomTabNavigator();

function TabIcon({ name, focused }: { name: string; focused: boolean }) {
  return (
    <View style={styles.iconContainer}>
      <Text style={[styles.iconText, focused && styles.iconTextFocused]}>
        {name.charAt(0)}
      </Text>
    </View>
  );
}

const renderNativeIcon = ({ focused }: { focused: boolean }) => (
  <TabIcon name="Native" focused={focused} />
);

const renderDateTimeIcon = ({ focused }: { focused: boolean }) => (
  <TabIcon name="DateTime" focused={focused} />
);

const renderModalIcon = ({ focused }: { focused: boolean }) => (
  <TabIcon name="Modal" focused={focused} />
);

function AppContent() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#8E8E93',
        headerShown: true,
      }}
    >
      <Tab.Screen
        name="native-date"
        component={NativeDate}
        options={{
          title: 'Native Date',
          tabBarIcon: renderNativeIcon,
        }}
      />
      <Tab.Screen
        name="datetime"
        component={DateTime}
        options={{
          title: 'DateTime',
          tabBarIcon: renderDateTimeIcon,
        }}
      />
      <Tab.Screen
        name="modal-date"
        component={ModalDate}
        options={{
          title: 'Modal Date',
          tabBarIcon: renderModalIcon,
        }}
      />
      <Tab.Screen
        name="custom-picker"
        component={CustomPicker}
        options={{
          title: 'Custom',
          tabBarIcon: renderModalIcon,
        }}
      />
    </Tab.Navigator>
  );
}

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <NavigationContainer>
        <LanguageProvider>
          <AppContent />
        </LanguageProvider>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#F2F2F7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#8E8E93',
  },
  iconTextFocused: {
    color: '#007AFF',
  },
});

export default App;
