import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useStore } from '../store/useStore';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { styled } from 'nativewind';

const StyledSafeAreaView = styled(SafeAreaView);

export const ProfileScreen = () => {
    const navigation = useNavigation();
    const { user, mascot } = useStore();

    return (
        <View className="flex-1">
            <LinearGradient
                colors={['#3b82f6', '#8b5cf6', '#ec4899']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                className="flex-1"
            >
                <StyledSafeAreaView className="flex-1">
                    {/* Header */}
                    <View className="px-6 pt-4 pb-6">
                        <TouchableOpacity
                            onPress={() => navigation.goBack()}
                            className="bg-white/20 px-4 py-2 rounded-full self-start mb-4"
                        >
                            <Text className="text-white font-bold">← Back</Text>
                        </TouchableOpacity>
                        <Text className="text-3xl font-bold text-white">Your Profile</Text>
                        <Text className="text-white/80">Track your progress</Text>
                    </View>

                    <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
                        {/* User Card */}
                        <View className="bg-white/95 rounded-3xl p-6 shadow-xl items-center mb-6">
                            <View className="w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mb-4 justify-center items-center">
                                <Text className="text-4xl">👤</Text>
                            </View>
                            <Text className="text-2xl font-bold text-gray-800 mb-1">Focus Master</Text>
                            <Text className="text-purple-600 font-semibold">Level {mascot.level}</Text>
                        </View>

                        {/* Stats Grid */}
                        <View className="flex-row mb-6 space-x-3">
                            <View className="flex-1 bg-white/95 rounded-2xl p-4 shadow-lg">
                                <Text className="text-blue-600 text-xs font-semibold mb-1">FOCUS TIME</Text>
                                <Text className="text-3xl font-bold text-blue-900">{user.totalFocusMinutes}</Text>
                                <Text className="text-blue-600 text-xs mt-1">Minutes</Text>
                            </View>
                            <View className="flex-1 bg-white/95 rounded-2xl p-4 shadow-lg">
                                <Text className="text-orange-600 text-xs font-semibold mb-1">STREAK</Text>
                                <Text className="text-3xl font-bold text-orange-900">{user.streak}</Text>
                                <Text className="text-orange-600 text-xs mt-1">🔥 Days</Text>
                            </View>
                        </View>

                        <View className="flex-row mb-6 space-x-3">
                            <View className="flex-1 bg-white/95 rounded-2xl p-4 shadow-lg">
                                <Text className="text-yellow-600 text-xs font-semibold mb-1">GOLD</Text>
                                <Text className="text-3xl font-bold text-yellow-900">{user.gold}</Text>
                                <Text className="text-yellow-600 text-xs mt-1">🪙 Coins</Text>
                            </View>
                            <View className="flex-1 bg-white/95 rounded-2xl p-4 shadow-lg">
                                <Text className="text-purple-600 text-xs font-semibold mb-1">GEMS</Text>
                                <Text className="text-3xl font-bold text-purple-900">{user.gems}</Text>
                                <Text className="text-purple-600 text-xs mt-1">💎 Gems</Text>
                            </View>
                        </View>

                        {/* Milestones */}
                        <Text className="text-2xl font-bold text-white mb-4">🏆 Milestones</Text>

                        <View className="bg-white/95 rounded-2xl p-5 shadow-lg mb-4">
                            <View className="flex-row justify-between items-center mb-2">
                                <Text className="font-bold text-gray-800 text-lg">Beginner Focus</Text>
                                <Text className="text-blue-600 font-bold">{Math.min(100, user.totalFocusMinutes)}%</Text>
                            </View>
                            <Text className="text-gray-600 text-sm mb-3">Reach 100 minutes of focus time</Text>
                            <View className="h-3 bg-gray-200 rounded-full overflow-hidden">
                                <LinearGradient
                                    colors={['#3b82f6', '#8b5cf6']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    className="h-full"
                                    style={{ width: `${Math.min(100, (user.totalFocusMinutes / 100) * 100)}%` }}
                                />
                            </View>
                        </View>

                        <View className="bg-white/95 rounded-2xl p-5 shadow-lg mb-4">
                            <View className="flex-row justify-between items-center mb-2">
                                <Text className="font-bold text-gray-800 text-lg">Streak Master</Text>
                                <Text className="text-orange-600 font-bold">{Math.min(100, (user.streak / 7) * 100).toFixed(0)}%</Text>
                            </View>
                            <Text className="text-gray-600 text-sm mb-3">Maintain a 7-day streak</Text>
                            <View className="h-3 bg-gray-200 rounded-full overflow-hidden">
                                <LinearGradient
                                    colors={['#f59e0b', '#ef4444']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    className="h-full"
                                    style={{ width: `${Math.min(100, (user.streak / 7) * 100)}%` }}
                                />
                            </View>
                        </View>

                        <View className="bg-white/95 rounded-2xl p-5 shadow-lg mb-6">
                            <View className="flex-row justify-between items-center mb-2">
                                <Text className="font-bold text-gray-800 text-lg">Gold Collector</Text>
                                <Text className="text-yellow-600 font-bold">{Math.min(100, (user.gold / 500) * 100).toFixed(0)}%</Text>
                            </View>
                            <Text className="text-gray-600 text-sm mb-3">Collect 500 gold coins</Text>
                            <View className="h-3 bg-gray-200 rounded-full overflow-hidden">
                                <LinearGradient
                                    colors={['#f59e0b', '#eab308']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    className="h-full"
                                    style={{ width: `${Math.min(100, (user.gold / 500) * 100)}%` }}
                                />
                            </View>
                        </View>
                    </ScrollView>
                </StyledSafeAreaView>
            </LinearGradient>
        </View>
    );
};
