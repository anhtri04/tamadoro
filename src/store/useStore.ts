import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppState, Mascot, UserStats, Quest } from '../types';

const INITIAL_MASCOT: Mascot = {
    hunger: 50,
    energy: 100,
    happiness: 80,
    xp: 0,
    level: 1,
    stage: 'BABY',
    state: 'HAPPY',
    name: 'Foco',
};

const INITIAL_USER: UserStats = {
    gold: 0,
    gems: 0,
    totalFocusMinutes: 0,
    streak: 0,
    lastFocusDate: null,
};

export const useStore = create<AppState>()(
    persist(
        (set, get) => ({
            mascot: INITIAL_MASCOT,
            user: INITIAL_USER,
            quests: [
                { id: 'q1', title: 'Focus for 25 mins', description: 'Complete one full session', reward: { type: 'XP', amount: 50 }, isCompleted: false, progress: 0, target: 1, type: 'DAILY' },
                { id: 'q2', title: 'Feed Mascot', description: 'Give your mascot a treat', reward: { type: 'GOLD', amount: 10 }, isCompleted: false, progress: 0, target: 1, type: 'DAILY' },
            ],
            inventory: [],

            feedMascot: (amount) =>
                set((state) => ({
                    ...state,
                    mascot: {
                        ...state.mascot,
                        hunger: Math.min(100, state.mascot.hunger + amount),
                        happiness: Math.min(100, state.mascot.happiness + 5),
                        state: 'EATING',
                    },
                })),

            playWithMascot: () =>
                set((state) => ({
                    ...state,
                    mascot: {
                        ...state.mascot,
                        happiness: Math.min(100, state.mascot.happiness + 10),
                        energy: Math.max(0, state.mascot.energy - 10),
                        state: 'HAPPY',
                    },
                })),

            addXP: (amount) =>
                set((state) => {
                    const newXP = state.mascot.xp + amount;
                    // Simple level up logic: Level * 100 XP required
                    const levelUp = newXP >= state.mascot.level * 100;
                    return {
                        ...state,
                        mascot: {
                            ...state.mascot,
                            xp: newXP,
                            level: levelUp ? state.mascot.level + 1 : state.mascot.level,
                            happiness: Math.min(100, state.mascot.happiness + (levelUp ? 20 : 0)),
                        },
                    };
                }),

            addGold: (amount) =>
                set((state) => ({
                    ...state,
                    user: { ...state.user, gold: state.user.gold + amount },
                })),

            addFocusMinutes: (minutes) =>
                set((state) => ({
                    ...state,
                    user: { ...state.user, totalFocusMinutes: state.user.totalFocusMinutes + minutes },
                })),

            updateStreak: () =>
                set((state) => {
                    const today = new Date().toISOString().split('T')[0];
                    const lastDate = state.user.lastFocusDate;

                    if (lastDate === today) return state; // Already updated today

                    const yesterday = new Date();
                    yesterday.setDate(yesterday.getDate() - 1);
                    const yesterdayString = yesterday.toISOString().split('T')[0];

                    const isConsecutive = lastDate === yesterdayString;

                    return {
                        ...state,
                        user: {
                            ...state.user,
                            streak: isConsecutive ? state.user.streak + 1 : 1,
                            lastFocusDate: today,
                        },
                    };
                }),

            completeQuest: (questId) =>
                set((state) => {
                    const quest = state.quests.find((q) => q.id === questId);
                    if (!quest || quest.isCompleted) return state;

                    // Award the reward based on type
                    let updatedUser = { ...state.user };
                    let updatedMascot = { ...state.mascot };

                    switch (quest.reward.type) {
                        case 'GOLD':
                            updatedUser.gold += quest.reward.amount;
                            break;
                        case 'XP':
                            const newXP = state.mascot.xp + quest.reward.amount;
                            const levelUp = newXP >= state.mascot.level * 100;
                            updatedMascot = {
                                ...state.mascot,
                                xp: newXP,
                                level: levelUp ? state.mascot.level + 1 : state.mascot.level,
                                happiness: Math.min(100, state.mascot.happiness + (levelUp ? 20 : 0)),
                            };
                            break;
                        case 'GEMS':
                            updatedUser.gems += quest.reward.amount;
                            break;
                    }

                    return {
                        ...state,
                        quests: state.quests.map((q) =>
                            q.id === questId ? { ...q, isCompleted: true, progress: q.target } : q
                        ),
                        user: updatedUser,
                        mascot: updatedMascot,
                    };
                }),

            resetDailyQuests: () => {
                // TODO: Implement quest generation logic
            },

            addQuest: (quest) =>
                set((state) => ({
                    ...state,
                    quests: [...state.quests, quest],
                })),

            deleteQuest: (questId) =>
                set((state) => ({
                    ...state,
                    quests: state.quests.filter((q) => q.id !== questId),
                })),

            setMascotState: (mascotState) =>
                set((state) => ({
                    ...state,
                    mascot: { ...state.mascot, state: mascotState },
                })),

            // Inventory management
            addToInventory: (item, quantity = 1) =>
                set((state) => {
                    const existingItem = state.inventory.find((i) => i.id === item.id);
                    if (existingItem) {
                        return {
                            ...state,
                            inventory: state.inventory.map((i) =>
                                i.id === item.id ? { ...i, quantity: i.quantity + quantity } : i
                            ),
                        };
                    }
                    return {
                        ...state,
                        inventory: [...state.inventory, { ...item, quantity }],
                    };
                }),

            useInventoryItem: (itemId) =>
                set((state) => {
                    const item = state.inventory.find((i) => i.id === itemId);
                    if (!item || item.quantity <= 0) return state;

                    let updatedMascot = { ...state.mascot };

                    // Apply item effects
                    if (item.type === 'FOOD') {
                        updatedMascot.hunger = Math.min(100, state.mascot.hunger + item.value);
                        updatedMascot.happiness = Math.min(100, state.mascot.happiness + 5);
                        updatedMascot.state = 'EATING';
                    } else if (item.type === 'TOY') {
                        updatedMascot.happiness = Math.min(100, state.mascot.happiness + item.value);
                        updatedMascot.energy = Math.max(0, state.mascot.energy - 5);
                        updatedMascot.state = 'PLAYING';
                    }

                    // Decrease quantity or remove item
                    const updatedInventory =
                        item.quantity === 1
                            ? state.inventory.filter((i) => i.id !== itemId)
                            : state.inventory.map((i) =>
                                i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i
                            );

                    return {
                        ...state,
                        mascot: updatedMascot,
                        inventory: updatedInventory,
                    };
                }),

            // New mascot interactions
            petMascot: () =>
                set((state) => ({
                    ...state,
                    mascot: {
                        ...state.mascot,
                        happiness: Math.min(100, state.mascot.happiness + 5),
                        state: 'HAPPY',
                    },
                })),

            cleanMascot: () =>
                set((state) => ({
                    ...state,
                    mascot: {
                        ...state.mascot,
                        happiness: Math.min(100, state.mascot.happiness + 10),
                        energy: Math.min(100, state.mascot.energy + 5),
                        state: 'HAPPY',
                    },
                })),

            putMascotToSleep: () =>
                set((state) => ({
                    ...state,
                    mascot: {
                        ...state.mascot,
                        energy: Math.min(100, state.mascot.energy + 30),
                        state: 'SLEEPING',
                    },
                })),

            trainMascot: () =>
                set((state) => {
                    if (state.mascot.energy < 20) return state; // Not enough energy

                    const newXP = state.mascot.xp + 25;
                    const levelUp = newXP >= state.mascot.level * 100;

                    return {
                        ...state,
                        mascot: {
                            ...state.mascot,
                            xp: newXP,
                            level: levelUp ? state.mascot.level + 1 : state.mascot.level,
                            energy: state.mascot.energy - 20,
                            happiness: Math.min(100, state.mascot.happiness + (levelUp ? 20 : 5)),
                            state: 'TRAINING',
                        },
                    };
                }),
        }),
        {
            name: 'focus-quest-storage',
            storage: createJSONStorage(() => AsyncStorage),
            version: 1,
            partialize: (state) => ({
                mascot: state.mascot,
                user: state.user,
                quests: state.quests,
                inventory: state.inventory,
            }),
        }
    )
);
