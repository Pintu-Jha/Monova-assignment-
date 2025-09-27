import * as React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Provider as PaperProvider } from 'react-native-paper';
import Save from './src/screens/SaveScreen';
import Home from './src/screens/Home';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

function App() {
  return (
    <PaperProvider>
      <SafeAreaProvider>
        <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
          <NavigationContainer>
            <Tab.Navigator
            id={undefined}
            initialRouteName='Save'
              screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                  let iconName: keyof typeof MaterialCommunityIcons.glyphMap = 'home';

                  if (route.name === 'Home') {
                    iconName = focused ? 'home' : 'home-outline';
                  } else if (route.name === 'Save') {
                    iconName = focused ? 'heart' : 'heart-outline';
                  }

                  return (
                    <MaterialCommunityIcons
                      name={iconName}
                      size={size}
                      color={color}
                      accessibilityLabel={`${route.name} tab`}
                      accessibilityRole="button"
                    />
                  );
                },
                tabBarActiveTintColor: '#000',
                tabBarInactiveTintColor: 'orange',
                tabBarShowLabel: false,
                headerShown: false,
                tabBarStyle: { backgroundColor: '#fdf9f6' }
              })}
            >
              <Tab.Screen
                name="Home"
                component={Home}
                options={{
                  tabBarAccessibilityLabel: 'Go to Home screen',
                }}
              />
              <Tab.Screen
                name="Save"
                component={Save}
                options={{
                  tabBarAccessibilityLabel: 'Go to Saved items',
                }}
              />
            </Tab.Navigator>
          </NavigationContainer>
        </SafeAreaView>
      </SafeAreaProvider>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fdf9f6',
  },
});

export default App;
