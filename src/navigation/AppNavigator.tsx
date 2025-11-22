import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '../screens/HomeScreen';
import { FocusScreen } from '../screens/FocusScreen';
import { MascotScreen } from '../screens/MascotScreen';
import { ShopScreen } from '../screens/ShopScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { QuestsScreen } from '../screens/QuestsScreen';

const Stack = createNativeStackNavigator();

export const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="Focus" component={FocusScreen} />
                <Stack.Screen name="Mascot" component={MascotScreen} />
                <Stack.Screen name="Shop" component={ShopScreen} />
                <Stack.Screen name="Profile" component={ProfileScreen} />
                <Stack.Screen name="Quests" component={QuestsScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};
