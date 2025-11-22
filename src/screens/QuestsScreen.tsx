import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Modal, TextInput } from 'react-native';
import { useStore } from '../store/useStore';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { styled } from 'nativewind';
import { Quest } from '../types';

const StyledSafeAreaView = styled(SafeAreaView);

export const QuestsScreen = () => {
    const navigation = useNavigation();
    const { quests, addQuest, deleteQuest, completeQuest } = useStore();
    const [modalVisible, setModalVisible] = useState(false);
    const [newQuest, setNewQuest] = useState({
        title: '',
        description: '',
        rewardType: 'GOLD' as 'XP' | 'GOLD' | 'GEMS',
        rewardAmount: '',
        target: '',
    });

    const handleAddQuest = () => {
        if (!newQuest.title || !newQuest.description || !newQuest.rewardAmount || !newQuest.target) {
            return;
        }

        const quest: Quest = {
            id: `custom-${Date.now()}`,
            title: newQuest.title,
            description: newQuest.description,
            reward: {
                type: newQuest.rewardType,
                amount: parseInt(newQuest.rewardAmount),
            },
            isCompleted: false,
            progress: 0,
            target: parseInt(newQuest.target),
            type: 'DAILY',
        };

        addQuest(quest);
        setModalVisible(false);
        setNewQuest({
            title: '',
            description: '',
            rewardType: 'GOLD',
            rewardAmount: '',
            target: '',
        });
    };

    const getRewardColor = (type: string) => {
        switch (type) {
            case 'XP': return ['#8b5cf6', '#7c3aed'];
            case 'GOLD': return ['#f59e0b', '#d97706'];
            case 'GEMS': return ['#ec4899', '#db2777'];
            default: return ['#10b981', '#059669'];
        }
    };

    const getRewardIcon = (type: string) => {
        switch (type) {
            case 'XP': return '⭐';
            case 'GOLD': return '🪙';
            case 'GEMS': return '💎';
            default: return '🎁';
        }
    };

    return (
        <View className="flex-1">
            <LinearGradient
                colors={['#10b981', '#06b6d4', '#3b82f6']}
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
                        <View className="flex-row justify-between items-center">
                            <View>
                                <Text className="text-3xl font-bold text-white mb-1">Quests</Text>
                                <Text className="text-white/80">Complete tasks for rewards</Text>
                            </View>
                            <TouchableOpacity
                                onPress={() => setModalVisible(true)}
                                className="bg-white/95 px-5 py-3 rounded-2xl shadow-lg"
                            >
                                <Text className="text-2xl">➕</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
                        {quests.length === 0 ? (
                            <View className="bg-white/95 rounded-3xl p-8 items-center shadow-xl">
                                <Text className="text-6xl mb-4">📋</Text>
                                <Text className="text-gray-800 font-bold text-xl mb-2">No Quests Yet</Text>
                                <Text className="text-gray-600 text-center">Tap the + button to create your first quest!</Text>
                            </View>
                        ) : (
                            quests.map((quest) => (
                                <View key={quest.id} className="mb-4">
                                    <View className="bg-white/95 rounded-2xl p-5 shadow-lg">
                                        <View className="flex-row justify-between items-start mb-3">
                                            <View className="flex-1 mr-3">
                                                <Text className="text-xl font-bold text-gray-800 mb-1">{quest.title}</Text>
                                                <Text className="text-gray-600 text-sm">{quest.description}</Text>
                                            </View>
                                            {!quest.isCompleted && quest.id.startsWith('custom-') && (
                                                <TouchableOpacity
                                                    onPress={() => deleteQuest(quest.id)}
                                                    className="bg-red-100 px-3 py-1 rounded-full"
                                                >
                                                    <Text className="text-red-600 font-bold">✕</Text>
                                                </TouchableOpacity>
                                            )}
                                        </View>

                                        {/* Progress Bar */}
                                        <View className="mb-3">
                                            <View className="flex-row justify-between mb-1">
                                                <Text className="text-xs text-gray-500">Progress</Text>
                                                <Text className="text-xs text-gray-500">{quest.progress}/{quest.target}</Text>
                                            </View>
                                            <View className="h-2 bg-gray-200 rounded-full overflow-hidden">
                                                <LinearGradient
                                                    colors={getRewardColor(quest.reward.type)}
                                                    className="h-full"
                                                    style={{ width: `${Math.min(100, (quest.progress / quest.target) * 100)}%` }}
                                                />
                                            </View>
                                        </View>

                                        {/* Reward and Action */}
                                        <View className="flex-row justify-between items-center">
                                            <View className="flex-row items-center">
                                                <Text className="text-2xl mr-2">{getRewardIcon(quest.reward.type)}</Text>
                                                <View>
                                                    <Text className="text-xs text-gray-500">Reward</Text>
                                                    <Text className="font-bold text-gray-800">{quest.reward.amount} {quest.reward.type}</Text>
                                                </View>
                                            </View>

                                            {quest.isCompleted ? (
                                                <View className="bg-green-100 px-4 py-2 rounded-full">
                                                    <Text className="text-green-700 font-bold">✓ Complete</Text>
                                                </View>
                                            ) : (
                                                <TouchableOpacity
                                                    onPress={() => completeQuest(quest.id)}
                                                >
                                                    <LinearGradient
                                                        colors={getRewardColor(quest.reward.type)}
                                                        className="px-5 py-2 rounded-full"
                                                    >
                                                        <Text className="text-white font-bold">Complete</Text>
                                                    </LinearGradient>
                                                </TouchableOpacity>
                                            )}
                                        </View>
                                    </View>
                                </View>
                            ))
                        )}
                    </ScrollView>

                    {/* Add Quest Modal */}
                    <Modal
                        animationType="slide"
                        transparent={true}
                        visible={modalVisible}
                        onRequestClose={() => setModalVisible(false)}
                    >
                        <View className="flex-1 justify-end bg-black/50">
                            <View className="bg-white rounded-t-3xl p-6">
                                <View className="flex-row justify-between items-center mb-6">
                                    <Text className="text-2xl font-bold text-gray-800">Create Quest</Text>
                                    <TouchableOpacity onPress={() => setModalVisible(false)}>
                                        <Text className="text-gray-500 text-3xl">×</Text>
                                    </TouchableOpacity>
                                </View>

                                <ScrollView showsVerticalScrollIndicator={false}>
                                    <Text className="text-gray-700 font-semibold mb-2">Title</Text>
                                    <TextInput
                                        className="bg-gray-100 p-4 rounded-xl mb-4 text-gray-800"
                                        placeholder="Quest title"
                                        value={newQuest.title}
                                        onChangeText={(text) => setNewQuest({ ...newQuest, title: text })}
                                    />

                                    <Text className="text-gray-700 font-semibold mb-2">Description</Text>
                                    <TextInput
                                        className="bg-gray-100 p-4 rounded-xl mb-4 text-gray-800"
                                        placeholder="What needs to be done?"
                                        value={newQuest.description}
                                        onChangeText={(text) => setNewQuest({ ...newQuest, description: text })}
                                        multiline
                                    />

                                    <Text className="text-gray-700 font-semibold mb-2">Reward Type</Text>
                                    <View className="flex-row mb-4 space-x-2">
                                        {(['GOLD', 'XP', 'GEMS'] as const).map((type) => (
                                            <TouchableOpacity
                                                key={type}
                                                onPress={() => setNewQuest({ ...newQuest, rewardType: type })}
                                                className={`flex-1 p-3 rounded-xl ${newQuest.rewardType === type ? 'bg-blue-500' : 'bg-gray-100'}`}
                                            >
                                                <Text className={`text-center font-bold ${newQuest.rewardType === type ? 'text-white' : 'text-gray-700'}`}>
                                                    {getRewardIcon(type)} {type}
                                                </Text>
                                            </TouchableOpacity>
                                        ))}
                                    </View>

                                    <View className="flex-row space-x-3 mb-6">
                                        <View className="flex-1">
                                            <Text className="text-gray-700 font-semibold mb-2">Reward Amount</Text>
                                            <TextInput
                                                className="bg-gray-100 p-4 rounded-xl text-gray-800"
                                                placeholder="50"
                                                keyboardType="numeric"
                                                value={newQuest.rewardAmount}
                                                onChangeText={(text) => setNewQuest({ ...newQuest, rewardAmount: text })}
                                            />
                                        </View>
                                        <View className="flex-1">
                                            <Text className="text-gray-700 font-semibold mb-2">Target</Text>
                                            <TextInput
                                                className="bg-gray-100 p-4 rounded-xl text-gray-800"
                                                placeholder="1"
                                                keyboardType="numeric"
                                                value={newQuest.target}
                                                onChangeText={(text) => setNewQuest({ ...newQuest, target: text })}
                                            />
                                        </View>
                                    </View>

                                    <TouchableOpacity onPress={handleAddQuest}>
                                        <LinearGradient
                                            colors={['#10b981', '#059669']}
                                            className="p-4 rounded-xl shadow-lg"
                                        >
                                            <Text className="text-white font-bold text-center text-lg">Create Quest</Text>
                                        </LinearGradient>
                                    </TouchableOpacity>
                                </ScrollView>
                            </View>
                        </View>
                    </Modal>
                </StyledSafeAreaView>
            </LinearGradient>
        </View>
    );
};
