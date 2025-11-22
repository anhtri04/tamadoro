import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTimer } from '../hooks/useTimer';
import { useStore } from '../store/useStore';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { styled } from 'nativewind';

const StyledSafeAreaView = styled(SafeAreaView);

export const FocusScreen = () => {
    const navigation = useNavigation();
    const { addXP, addGold, addFocusMinutes, updateStreak, setMascotState, mascot } = useStore();

    const onComplete = (mode: string) => {
        if (mode === 'FOCUS') {
            const minutes = 25; // Default
            addXP(minutes * 2);
            addGold(5);
            addFocusMinutes(minutes);
            updateStreak();
            setMascotState('HAPPY');
            Alert.alert("Focus Complete!", "You earned XP and Gold!");
            navigation.goBack();
        }
    };

    const onBreak = () => {
        setMascotState('SAD');
        Alert.alert("Focus Broken!", "Your mascot is sad now...");
        navigation.goBack();
    };

    const { timeLeft, isActive, startTimer, pauseTimer, resetTimer } = useTimer({
        onComplete,
        onBreak
    });

    useEffect(() => {
        startTimer();
        return () => {
            // Cleanup if needed
        };
    }, []);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <View className="flex-1">
            <LinearGradient
                colors={['#6366f1', '#8b5cf6', '#d946ef']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                className="flex-1"
            >
                <StyledSafeAreaView className="flex-1 justify-center items-center px-6">
                    {/* Back Button */}
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        className="absolute top-12 left-6 bg-white/20 px-4 py-2 rounded-full"
                    >
                        <Text className="text-white font-bold">← Back</Text>
                    </TouchableOpacity>

                    {/* Timer Display */}
                    <View className="items-center mb-12">
                        <Text className="text-white/80 text-lg mb-4">Stay Focused!</Text>
                        <View className="bg-white/95 rounded-3xl px-12 py-8 shadow-2xl">
                            <Text className="text-7xl font-bold text-indigo-600">
                                {formatTime(timeLeft)}
                            </Text>
                        </View>
                        <View className="mt-6 bg-white/20 px-6 py-3 rounded-full">
                            <Text className="text-white font-semibold">25 Minute Session</Text>
                        </View>
                    </View>

                    {/* Mascot Display */}
                    <View className="mb-12">
                        <View className="w-48 h-48 bg-white/90 rounded-full justify-center items-center shadow-xl">
                            <Text className="text-8xl">
                                {mascot.state === 'SAD' ? '😢' : '🦉'}
                            </Text>
                        </View>
                        <View className="mt-4 bg-white/90 px-6 py-2 rounded-full self-center">
                            <Text className="text-indigo-700 font-bold">
                                {mascot.state === 'SAD' ? 'Keep going!' : 'You got this!'}
                            </Text>
                        </View>
                    </View>

                    {/* Give Up Button */}
                    <TouchableOpacity
                        onPress={() => {
                            Alert.alert(
                                "Give Up?",
                                "Are you sure you want to stop focusing?",
                                [
                                    { text: "Cancel", style: "cancel" },
                                    { text: "Yes, Give Up", style: "destructive", onPress: onBreak }
                                ]
                            );
                        }}
                    >
                        <LinearGradient
                            colors={['#ef4444', '#dc2626']}
                            className="px-8 py-4 rounded-2xl shadow-lg"
                        >
                            <Text className="text-white font-bold text-lg">Give Up</Text>
                        </LinearGradient>
                    </TouchableOpacity>

                    {/* Motivational Text */}
                    <Text className="text-white/60 text-sm mt-8 text-center px-8">
                        Complete this session to earn rewards and keep your streak!
                    </Text>
                </StyledSafeAreaView>
            </LinearGradient>
        </View>
    );
};
