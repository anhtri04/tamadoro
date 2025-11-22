import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useStore } from '../store/useStore';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { styled } from 'nativewind';

const StyledSafeAreaView = styled(SafeAreaView);

const SHOP_ITEMS = [
    { id: 'food_apple', name: 'Apple', icon: '🍎', cost: 10, type: 'FOOD', value: 20 },
    { id: 'food_cake', name: 'Cake', icon: '🍰', cost: 50, type: 'FOOD', value: 50 },
    { id: 'food_pizza', name: 'Pizza', icon: '🍕', cost: 40, type: 'FOOD', value: 40 },
    { id: 'food_burger', name: 'Burger', icon: '🍔', cost: 45, type: 'FOOD', value: 45 },
    { id: 'toy_ball', name: 'Ball', icon: '⚽', cost: 30, type: 'TOY', value: 15 },
    { id: 'toy_kite', name: 'Kite', icon: '🪁', cost: 60, type: 'TOY', value: 25 },
    { id: 'skin_hat', name: 'Cool Hat', icon: '🎩', cost: 200, type: 'ACCESSORY', value: 0 },
    { id: 'skin_glasses', name: 'Sunglasses', icon: '😎', cost: 150, type: 'ACCESSORY', value: 0 },
    { id: 'skin_scarf', name: 'Scarf', icon: '🧣', cost: 100, type: 'ACCESSORY', value: 0 },
    { id: 'item_laptop', name: 'Laptop', icon: '💻', cost: 500, type: 'ITEM', value: 0 },
];

export const ShopScreen = () => {
    const navigation = useNavigation();
    const { user, inventory, addGold, addToInventory } = useStore();

    const getOwnedQuantity = (itemId: string) => {
        const item = inventory.find((i) => i.id === itemId);
        return item ? item.quantity : 0;
    };

    const buyItem = (item: typeof SHOP_ITEMS[0]) => {
        if (user.gold >= item.cost) {
            addGold(-item.cost);
            if (item.type === 'FOOD') {
                addToInventory({
                    id: item.id,
                    name: item.name,
                    icon: item.icon,
                    type: item.type,
                    value: item.value,
                });
                Alert.alert("Success", `Bought ${item.name}! Check your inventory in the Mascot Room.`);
            } else if (item.type === 'TOY') {
                addToInventory({
                    id: item.id,
                    name: item.name,
                    icon: item.icon,
                    type: item.type,
                    value: item.value,
                });
                Alert.alert("Success", `Bought ${item.name}! Use it from your inventory.`);
            } else {
                Alert.alert("Success", `Bought ${item.name}!`);
            }
        } else {
            Alert.alert("Error", "Not enough gold!");
        }
    };

    return (
        <View className="flex-1">
            <LinearGradient
                colors={['#f59e0b', '#f97316', '#ec4899']}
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
                                <Text className="text-3xl font-bold text-white mb-1">Shop</Text>
                                <Text className="text-white/80">Buy items for your mascot</Text>
                            </View>
                            <View className="bg-white/95 px-5 py-3 rounded-2xl shadow-lg">
                                <Text className="text-yellow-600 text-xs font-semibold">YOUR GOLD</Text>
                                <Text className="text-2xl font-bold text-yellow-900">{user.gold} 🪙</Text>
                            </View>
                        </View>
                    </View>

                    <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
                        {/* Food Section */}
                        <Text className="text-2xl font-bold text-white mb-4">🍎 Food</Text>
                        <View className="flex-row flex-wrap justify-between mb-6">
                            {SHOP_ITEMS.filter(i => i.type === 'FOOD').map((item) => {
                                const owned = getOwnedQuantity(item.id);
                                return (
                                    <TouchableOpacity
                                        key={item.id}
                                        className="w-[48%] mb-4"
                                        onPress={() => buyItem(item)}
                                    >
                                        <View className="bg-white/95 rounded-2xl p-4 shadow-lg items-center relative">
                                            {owned > 0 && (
                                                <View className="absolute top-2 right-2 bg-green-500 px-2 py-1 rounded-full">
                                                    <Text className="text-white text-xs font-bold">×{owned}</Text>
                                                </View>
                                            )}
                                            <Text className="text-5xl mb-2">{item.icon}</Text>
                                            <Text className="font-bold text-gray-800 text-lg">{item.name}</Text>
                                            <Text className="text-green-600 text-sm mb-2">+{item.value} Hunger</Text>
                                            <View className="bg-yellow-500 px-4 py-2 rounded-full">
                                                <Text className="text-white font-bold">{item.cost} 🪙</Text>
                                            </View>
                                        </View>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>

                        {/* Toys Section */}
                        <Text className="text-2xl font-bold text-white mb-4">🎾 Toys</Text>
                        <View className="flex-row flex-wrap justify-between mb-6">
                            {SHOP_ITEMS.filter(i => i.type === 'TOY').map((item) => {
                                const owned = getOwnedQuantity(item.id);
                                return (
                                    <TouchableOpacity
                                        key={item.id}
                                        className="w-[48%] mb-4"
                                        onPress={() => buyItem(item)}
                                    >
                                        <View className="bg-white/95 rounded-2xl p-4 shadow-lg items-center relative">
                                            {owned > 0 && (
                                                <View className="absolute top-2 right-2 bg-blue-500 px-2 py-1 rounded-full">
                                                    <Text className="text-white text-xs font-bold">×{owned}</Text>
                                                </View>
                                            )}
                                            <Text className="text-5xl mb-2">{item.icon}</Text>
                                            <Text className="font-bold text-gray-800 text-lg">{item.name}</Text>
                                            <Text className="text-blue-600 text-sm mb-2">+{item.value} Happy</Text>
                                            <View className="bg-yellow-500 px-4 py-2 rounded-full">
                                                <Text className="text-white font-bold">{item.cost} 🪙</Text>
                                            </View>
                                        </View>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>

                        {/* Accessories Section */}
                        <Text className="text-2xl font-bold text-white mb-4">✨ Accessories & Items</Text>
                        <View className="flex-row flex-wrap justify-between mb-6">
                            {SHOP_ITEMS.filter(i => i.type !== 'FOOD' && i.type !== 'TOY').map((item) => {
                                const owned = getOwnedQuantity(item.id);
                                return (
                                    <TouchableOpacity
                                        key={item.id}
                                        className="w-[48%] mb-4"
                                        onPress={() => buyItem(item)}
                                    >
                                        <View className="bg-white/95 rounded-2xl p-4 shadow-lg items-center relative">
                                            {owned > 0 && (
                                                <View className="absolute top-2 right-2 bg-purple-500 px-2 py-1 rounded-full">
                                                    <Text className="text-white text-xs font-bold">×{owned}</Text>
                                                </View>
                                            )}
                                            <Text className="text-5xl mb-2">{item.icon}</Text>
                                            <Text className="font-bold text-gray-800 text-lg">{item.name}</Text>
                                            <Text className="text-purple-600 text-sm mb-2">Cosmetic</Text>
                                            <View className="bg-yellow-500 px-4 py-2 rounded-full">
                                                <Text className="text-white font-bold">{item.cost} 🪙</Text>
                                            </View>
                                        </View>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>
                    </ScrollView>
                </StyledSafeAreaView>
            </LinearGradient>
        </View>
    );
};
