import { Drawer } from 'expo-router/drawer';
import React from 'react';

import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function DrawerLayout() {
  const colorScheme = useColorScheme();

  return (
      <Drawer
        screenOptions={{
          headerShown: true,
          drawerActiveTintColor: Colors[colorScheme ?? 'light'].tint,
          drawerInactiveTintColor: '#666',
          drawerActiveBackgroundColor: '#e6f4fe',
          drawerInactiveBackgroundColor: 'transparent',
          drawerStyle: {
            backgroundColor: '#fff',
            width: 280,
          },
          headerStyle: {
            backgroundColor: Colors[colorScheme ?? 'light'].background,
          },
          headerTintColor: Colors[colorScheme ?? 'light'].text,
          drawerType: 'front',
          swipeEnabled: true,
          swipeEdgeWidth: 50,
        }}
      >
        <Drawer.Screen
          name="(tabs)"
          options={{
            title: 'Home',
            drawerLabel: 'Home',
            headerShown: false,
            // drawerIcon: ({ color, size }) => (
            //   <Text style={{ fontSize: size, color }}>🏠</Text>
            // ),
          }}
        />
        <Drawer.Screen
          name="drawer-screens/Menu"
          options={{
            title: 'Menu',
            drawerLabel: 'Menu',
            headerTitle: 'Menu',
            // drawerIcon: ({ color, size }) => (
            //   <Text style={{ fontSize: size, color }}>📋</Text>
            // ),
          }}
        />
        <Drawer.Screen
          name="drawer-screens/About"
          options={{
            title: 'About',
            drawerLabel: 'About',
            headerTitle: 'About',
            // drawerIcon: ({ color, size }) => (
            //   <Text style={{ fontSize: size, color }}>ℹ️</Text>
            // ),
          }}
        />
        <Drawer.Screen
          name="drawer-screens/Help"
          options={{
            title: 'Help & Support',
            drawerLabel: 'Help & Support',
            headerTitle: 'Help & Support',
            // drawerIcon: ({ color, size }) => (
            //   <Text style={{ fontSize: size, color }}>❓</Text>
            // ),
          }}
        />
        <Drawer.Screen
          name="drawer-screens/Payment"
          options={{
            title: 'Payment',
            drawerLabel: 'Payment',
            headerTitle: 'Payment',
            // drawerIcon: ({ color, size }) => (
            //   <Text style={{ fontSize: size, color }}>💳</Text>
            // ),
          }}
        />
      </Drawer>
  );
}

