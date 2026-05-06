import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View, StyleSheet } from 'react-native';
import NativeDate from './native-date';
import DateTime from './datetime';
import ModalDate from './modal-date';
import CustomPicker from './custom-picker';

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

const _layout = () => {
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
          tabBarIcon: ({ focused }) => (
            <TabIcon name="Native" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="datetime"
        component={DateTime}
        options={{
          title: 'DateTime',
          tabBarIcon: ({ focused }) => (
            <TabIcon name="DateTime" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="modal-date"
        component={ModalDate}
        options={{
          title: 'Modal Date',
          tabBarIcon: ({ focused }) => (
            <TabIcon name="Modal" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="custom-picker"
        component={CustomPicker}
        options={{
          title: 'Custom Picker',
          tabBarIcon: ({ focused }) => (
            <TabIcon name="Custom" focused={focused} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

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

export default _layout;
