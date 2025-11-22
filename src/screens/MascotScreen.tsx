import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView, Alert } from 'react-native';
import { useStore } from '../store/useStore';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { styled } from 'nativewind';

const StyledSafeAreaView = styled(SafeAreaView);

export const MascotScreen = () => {
    const navigation = useNavigation();
    const { mascot, inventory, feedMascot, playWithMascot, petMascot, cleanMascot, putMascotToSleep, trainMascot, useInventoryItem } = useStore();
    const [inventoryModalVisible, setInventoryModalVisible] = useState(false);

    const getMascotEmoji = () => {
        switch (mascot.state) {
            case 'EATING': return '🍽️';
            case 'SLEEPING': return '😴';
            case 'PLAYING': return '🎮';
            case 'TRAINING': return '💪';
            case 'SAD': return '😢';
            case 'DIRTY': return '🤢';
            default: return '🦉';
        }
    };

    const handleFeed = () => {
        const foodItems = inventory.filter((item) => item.type === 'FOOD');
        if (foodItems.length === 0) {
            Alert.alert('No Food', 'Buy food from the shop first!');
            return;
        }
        setInventoryModalVisible(true);
    };

    const handleTrain = () => {
        if (mascot.energy < 20) {
            Alert.alert('Not Enough Energy', 'Your mascot needs at least 20 energy to train. Let them sleep!');
            return;
        }
        trainMascot();
    };

    const handlePlay = () => {
        if (mascot.energy < 10) {
            Alert.alert('Too Tired', 'Your mascot is too tired to play. Let them rest!');
            return;
        }
        playWithMascot();
    };

    const getStatColor = (value: number) => {
        if (value >= 70) return ['#10b981', '#059669'];
        if (value >= 40) return ['#f59e0b', '#d97706'];
        return ['#ef4444', '#dc2626'];
    };

    return (
        <View className="flex-1">
            <LinearGradient
                colors={['#ec4899', '#d946ef', '#8b5cf6']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                className="flex-1"
            >
                <StyledSafeAreaView className="flex-1">
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        className="ml-6 mt-2 mb-3 bg-white/20 px-4 py-2 rounded-full self-start"
                    >
                        <Text className="text-white font-bold">← Back</Text>
                    </TouchableOpacity>

                    <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
                        {/* Header */}
                        <View className="items-center mb-4">
                            <Text className="text-3xl font-bold text-white">{mascot.name}'s Room</Text>
                            <Text className="text-white/80 text-base">Level {mascot.level} • {mascot.stage}</Text>
                        </View>

                        {/* Mascot Display */}
                        <View className="items-center mb-6">
                            <View className="bg-white/95 rounded-3xl p-6 shadow-xl">
                                <View className="w-40 h-40 bg-gradient-to-br from-pink-200 to-purple-200 rounded-full justify-center items-center">
                                    <Text className="text-7xl">{getMascotEmoji()}</Text>
                                </View>
                                {mascot.state !== 'HAPPY' && (
                                    <View className="mt-3 bg-purple-100 px-4 py-2 rounded-full self-center">
                                        <Text className="text-purple-700 font-bold text-sm">{mascot.state}</Text>
                                    </View>
                                )}
                            </View>
                        </View>

                        {/* Stats Grid */}
                        <View className="mb-6">
                            <View className="flex-row mb-3 space-x-2">
                                <View className="flex-1 bg-white/90 rounded-2xl p-3 shadow-lg">
                                    <Text className="text-orange-600 text-xs font-semibold mb-1">HUNGER</Text>
                                    <Text className="text-2xl font-bold text-orange-900">{mascot.hunger}%</Text>
                                    <View className="h-2 bg-gray-200 rounded-full overflow-hidden mt-2">
                                        <LinearGradient
                                            colors={getStatColor(mascot.hunger)}
                                            className="h-full"
                                            style={{ width: `${mascot.hunger}%` }}
                                        />
                                    </View>
                                </View>
                                <View className="flex-1 bg-white/90 rounded-2xl p-3 shadow-lg">
                                    <Text className="text-blue-600 text-xs font-semibold mb-1">ENERGY</Text>
                                    <Text className="text-2xl font-bold text-blue-900">{mascot.energy}%</Text>
                                    <View className="h-2 bg-gray-200 rounded-full overflow-hidden mt-2">
                                        <LinearGradient
                                            colors={getStatColor(mascot.energy)}
                                            className="h-full"
                                            style={{ width: `${mascot.energy}%` }}
                                        />
                                    </View>
                                </View>
                            </View>

                            <View className="flex-row space-x-2">
                                <View className="flex-1 bg-white/90 rounded-2xl p-3 shadow-lg">
                                    <Text className="text-pink-600 text-xs font-semibold mb-1">HAPPINESS</Text>
                                    <Text className="text-2xl font-bold text-pink-900">{mascot.happiness}%</Text>
                                    <View className="h-2 bg-gray-200 rounded-full overflow-hidden mt-2">
                                        <LinearGradient
                                            colors={getStatColor(mascot.happiness)}
                                            className="h-full"
                                            style={{ width: `${mascot.happiness}%` }}
                                        />
                                    </View>
                                </View>
                                <View className="flex-1 bg-white/90 rounded-2xl p-3 shadow-lg">
                                    <Text className="text-purple-600 text-xs font-semibold mb-1">XP</Text>
                                    <Text className="text-2xl font-bold text-purple-900">{mascot.xp}/{mascot.level * 100}</Text>
                                    <View className="h-2 bg-gray-200 rounded-full overflow-hidden mt-2">
                                        <View
                                            className="h-full bg-purple-500"
                                            style={{ width: `${Math.min(100, (mascot.xp / (mascot.level * 100)) * 100)}%` }}
                                        />
                                    </View>
                                </View>
                            </View>
                        </View>

                        {/* Interaction Buttons */}
                        <View className="flex-row flex-wrap justify-between mb-6">
                            <TouchableOpacity onPress={handleFeed} className="w-[48%] mb-3">
                                <LinearGradient colors={['#10b981', '#059669']} className="rounded-2xl p-4 shadow-lg items-center">
                                    <Text className="text-4xl mb-1">🍎</Text>
                                    <Text className="text-white font-bold">Feed</Text>
                                    <Text className="text-white/80 text-xs">Use Food</Text>
                                </LinearGradient>
                            </TouchableOpacity>

                            <TouchableOpacity onPress={handlePlay} className="w-[48%] mb-3">
                                <LinearGradient colors={['#3b82f6', '#2563eb']} className="rounded-2xl p-4 shadow-lg items-center">
                                    <Text className="text-4xl mb-1">🎾</Text>
                                    <Text className="text-white font-bold">Play</Text>
                                    <Text className="text-white/80 text-xs">-10 Energy</Text>
                                </LinearGradient>
                            </TouchableOpacity>

                            <TouchableOpacity onPress={petMascot} className="w-[48%] mb-3">
                                <LinearGradient colors={['#ec4899', '#db2777']} className="rounded-2xl p-4 shadow-lg items-center">
                                    <Text className="text-4xl mb-1">🤗</Text>
                                    <Text className="text-white font-bold">Pet</Text>
                                    <Text className="text-white/80 text-xs">Free!</Text>
                                </LinearGradient>
                            </TouchableOpacity>

                            <TouchableOpacity onPress={cleanMascot} className="w-[48%] mb-3">
                                <LinearGradient colors={['#06b6d4', '#0891b2']} className="rounded-2xl p-4 shadow-lg items-center">
                                    <Text className="text-4xl mb-1">🧼</Text>
                                    <Text className="text-white font-bold">Clean</Text>
                                    <Text className="text-white/80 text-xs">+Energy</Text>
                                </LinearGradient>
                            </TouchableOpacity>

                            <TouchableOpacity onPress={putMascotToSleep} className="w-[48%] mb-3">
                                <LinearGradient colors={['#6366f1', '#4f46e5']} className="rounded-2xl p-4 shadow-lg items-center">
                                    <Text className="text-4xl mb-1">😴</Text>
                                    <Text className="text-white font-bold">Sleep</Text>
                                    <Text className="text-white/80 text-xs">+30 Energy</Text>
                                </LinearGradient>
                            </TouchableOpacity>

                            <TouchableOpacity onPress={handleTrain} className="w-[48%] mb-3">
                                <LinearGradient colors={['#f59e0b', '#d97706']} className="rounded-2xl p-4 shadow-lg items-center">
                                    <Text className="text-4xl mb-1">💪</Text>
                                    <Text className="text-white font-bold">Train</Text>
                                    <Text className="text-white/80 text-xs">-20 Energy</Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>
                    </ScrollView>

                    {/* Inventory Modal */}
                    <Modal
                        animationType="slide"
                        transparent={true}
                        visible={inventoryModalVisible}
                        onRequestClose={() => setInventoryModalVisible(false)}
                    >
                        <View className="flex-1 justify-end bg-black/50">
                            <View className="bg-white rounded-t-3xl p-6 max-h-96">
                                <View className="flex-row justify-between items-center mb-4">
                                    <Text className="text-2xl font-bold text-gray-800">Select Food</Text>
                                    <TouchableOpacity onPress={() => setInventoryModalVisible(false)}>
                                        <Text className="text-gray-500 text-3xl">×</Text>
                                    </TouchableOpacity>
                                </View>

                                <ScrollView>
                                    {inventory.filter((item) => item.type === 'FOOD').length === 0 ? (
                                        <View className="items-center py-8">
                                            <Text className="text-gray-400 text-lg">No food in inventory</Text>
                                            <Text className="text-gray-400 text-sm">Buy some from the shop!</Text>
                                        </View>
                                    ) : (
                                        inventory.filter((item) => item.type === 'FOOD').map((item) => (
                                            <TouchableOpacity
                                                key={item.id}
                                                className="flex-row items-center justify-between bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl mb-3"
                                                onPress={() => {
                                                    useInventoryItem(item.id);
                                                    setInventoryModalVisible(false);
                                                }}
                                            >
                                                <View className="flex-row items-center">
                                                    <Text className="text-4xl mr-3">{item.icon}</Text>
                                                    <View>
                                                        <Text className="font-bold text-gray-800 text-lg">{item.name}</Text>
                                                        <Text className="text-sm text-green-600">+{item.value} Hunger</Text>
                                                    </View>
                                                </View>
                                                <View className="bg-green-500 px-3 py-1 rounded-full">
                                                    <Text className="text-white font-bold">×{item.quantity}</Text>
                                                </View>
                                            </TouchableOpacity>
                                        ))
                                    )}
                                </ScrollView>
                            </View>
                        </View>
                    </Modal>
                </StyledSafeAreaView>
            </LinearGradient>
        </View>
    );
};
