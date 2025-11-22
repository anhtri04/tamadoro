import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useStore } from '../store/useStore';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { styled } from 'nativewind';

const StyledSafeAreaView = styled(SafeAreaView);

export const HomeScreen = () => {
    const navigation = useNavigation<any>();
    const { mascot, user } = useStore();

    return (
        <View className="flex-1 bg-gradient-to-br from-purple-400 via-pink-300 to-blue-300">
            <LinearGradient
                colors={['#a78bfa', '#f9a8d4', '#93c5fd']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                className="flex-1"
            >
                <StyledSafeAreaView className="flex-1">
                    <ScrollView className="flex-1 px-6">
                        {/* Header */}
                        <View className="pt-4 pb-6">
                            <Text className="text-3xl font-bold text-white mb-2">
                                Welcome Back! 👋
                            </Text>
                            <Text className="text-white/80 text-base">
                                Ready to focus with {mascot.name}?
                            </Text>
                        </View>

                        {/* Stats Cards */}
                        <View className="flex-row mb-6 space-x-3">
                            {/* Level Card */}
                            <View className="flex-1 bg-white/90 rounded-2xl p-4 shadow-lg">
                                <Text className="text-purple-600 text-xs font-semibold mb-1">LEVEL</Text>
                                <Text className="text-3xl font-bold text-purple-900">{mascot.level}</Text>
                                <Text className="text-purple-600 text-xs mt-1">{mascot.stage}</Text>
                            </View>

                            {/* Streak Card */}
                            <View className="flex-1 bg-white/90 rounded-2xl p-4 shadow-lg">
                                <Text className="text-orange-600 text-xs font-semibold mb-1">STREAK</Text>
                                <Text className="text-3xl font-bold text-orange-900">{user.streak}</Text>
                                <Text className="text-orange-600 text-xs mt-1">🔥 Days</Text>
                            </View>

                            {/* Gold Card */}
                            <View className="flex-1 bg-white/90 rounded-2xl p-4 shadow-lg">
                                <Text className="text-yellow-600 text-xs font-semibold mb-1">GOLD</Text>
                                <Text className="text-3xl font-bold text-yellow-900">{user.gold}</Text>
                                <Text className="text-yellow-600 text-xs mt-1">🪙 Coins</Text>
                            </View>
                        </View>

                        {/* Mascot Preview */}
                        <TouchableOpacity
                            onPress={() => navigation.navigate('Mascot')}
                            className="mb-6"
                        >
                            <View className="bg-white/95 rounded-3xl p-6 shadow-xl items-center">
                                <View className="w-40 h-40 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full justify-center items-center mb-4 shadow-lg">
                                    <Text className="text-7xl">🦉</Text>
                                </View>
                                <Text className="text-2xl font-bold text-purple-900 mb-1">{mascot.name}</Text>
                                <View className="flex-row items-center space-x-4 mt-2">
                                    <View className="items-center">
                                        <Text className="text-xs text-gray-500">Hunger</Text>
                                        <Text className="text-sm font-bold text-orange-600">{mascot.hunger}%</Text>
                                    </View>
                                    <View className="items-center">
                                        <Text className="text-xs text-gray-500">Energy</Text>
                                        <Text className="text-sm font-bold text-blue-600">{mascot.energy}%</Text>
                                    </View>
                                    <View className="items-center">
                                        <Text className="text-xs text-gray-500">Happy</Text>
                                        <Text className="text-sm font-bold text-pink-600">{mascot.happiness}%</Text>
                                    </View>
                                </View>
                                <View className="mt-3 bg-purple-100 px-4 py-2 rounded-full">
                                    <Text className="text-purple-700 font-semibold text-sm">Tap to visit room</Text>
                                </View>
                            </View>
                        </TouchableOpacity>

                        {/* Main Focus Button */}
                        <TouchableOpacity
                            onPress={() => navigation.navigate('Focus')}
                            className="mb-6"
                        >
                            <LinearGradient
                                colors={['#8b5cf6', '#ec4899']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                className="rounded-2xl p-6 shadow-xl"
                            >
                                <View className="flex-row items-center justify-between">
                                    <View>
                                        <Text className="text-white text-2xl font-bold mb-1">Start Focus</Text>
                                        <Text className="text-white/80 text-sm">Begin your 25-minute session</Text>
                                    </View>
                                    <View className="w-16 h-16 bg-white/20 rounded-full justify-center items-center">
                                        <Text className="text-4xl">⏱️</Text>
                                    </View>
                                </View>
                            </LinearGradient>
                        </TouchableOpacity>

                        {/* Navigation Grid */}
                        <View className="mb-6">
                            <Text className="text-white font-bold text-lg mb-3">Quick Actions</Text>
                            <View className="flex-row flex-wrap justify-between">
                                {/* Quests */}
                                <TouchableOpacity
                                    onPress={() => navigation.navigate('Quests')}
                                    className="w-[48%] mb-3"
                                >
                                    <LinearGradient
                                        colors={['#10b981', '#059669']}
                                        className="rounded-2xl p-5 shadow-lg"
                                    >
                                        <Text className="text-4xl mb-2">📋</Text>
                                        <Text className="text-white font-bold text-lg">Quests</Text>
                                        <Text className="text-white/80 text-xs">Daily tasks</Text>
                                    </LinearGradient>
                                </TouchableOpacity>

                                {/* Shop */}
                                <TouchableOpacity
                                    onPress={() => navigation.navigate('Shop')}
                                    className="w-[48%] mb-3"
                                >
                                    <LinearGradient
                                        colors={['#f59e0b', '#d97706']}
                                        className="rounded-2xl p-5 shadow-lg"
                                    >
                                        <Text className="text-4xl mb-2">🛒</Text>
                                        <Text className="text-white font-bold text-lg">Shop</Text>
                                        <Text className="text-white/80 text-xs">Buy items</Text>
                                    </LinearGradient>
                                </TouchableOpacity>

                                {/* Profile */}
                                <TouchableOpacity
                                    onPress={() => navigation.navigate('Profile')}
                                    className="w-[48%] mb-3"
                                >
                                    <LinearGradient
                                        colors={['#3b82f6', '#2563eb']}
                                        className="rounded-2xl p-5 shadow-lg"
                                    >
                                        <Text className="text-4xl mb-2">👤</Text>
                                        <Text className="text-white font-bold text-lg">Profile</Text>
                                        <Text className="text-white/80 text-xs">Your stats</Text>
                                    </LinearGradient>
                                </TouchableOpacity>

                                {/* Mascot Room */}
                                <TouchableOpacity
                                    onPress={() => navigation.navigate('Mascot')}
                                    className="w-[48%] mb-3"
                                >
                                    <LinearGradient
                                        colors={['#ec4899', '#db2777']}
                                        className="rounded-2xl p-5 shadow-lg"
                                    >
                                        <Text className="text-4xl mb-2">🏠</Text>
                                        <Text className="text-white font-bold text-lg">Room</Text>
                                        <Text className="text-white/80 text-xs">Visit mascot</Text>
                                    </LinearGradient>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </ScrollView>
                </StyledSafeAreaView>
            </LinearGradient>
        </View>
    );
};
