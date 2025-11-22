export type MascotState = 'HAPPY' | 'SAD' | 'SLEEPING' | 'EATING' | 'EVOLVING' | 'PLAYING' | 'TRAINING' | 'DIRTY';

export type MascotEvolutionStage = 'EGG' | 'BABY' | 'TEEN' | 'ADULT' | 'LEGENDARY';

export interface Mascot {
    hunger: number; // 0-100
    energy: number; // 0-100
    happiness: number; // 0-100
    xp: number;
    level: number;
    stage: MascotEvolutionStage;
    state: MascotState;
    name: string;
}

export interface UserStats {
    gold: number;
    gems: number;
    totalFocusMinutes: number;
    streak: number;
    lastFocusDate: string | null; // ISO date string
}

export interface Quest {
    id: string;
    title: string;
    description: string;
    reward: { type: 'XP' | 'GOLD' | 'GEMS'; amount: number };
    isCompleted: boolean;
    progress: number;
    target: number;
    type: 'DAILY' | 'WEEKLY';
}

export interface InventoryItem {
    id: string;
    name: string;
    icon: string;
    type: 'FOOD' | 'TOY' | 'ACCESSORY' | 'ITEM';
    value: number; // For food: hunger restoration, for toys: happiness boost
    quantity: number;
}

export interface AppState {
    mascot: Mascot;
    user: UserStats;
    quests: Quest[];
    inventory: InventoryItem[];

    // Actions
    feedMascot: (amount: number) => void;
    playWithMascot: () => void;
    addXP: (amount: number) => void;
    addGold: (amount: number) => void;
    addFocusMinutes: (minutes: number) => void;
    updateStreak: () => void;
    completeQuest: (questId: string) => void;
    resetDailyQuests: () => void;
    setMascotState: (state: MascotState) => void;
    addQuest: (quest: Quest) => void;
    deleteQuest: (questId: string) => void;

    // Inventory actions
    addToInventory: (item: Omit<InventoryItem, 'quantity'>, quantity?: number) => void;
    useInventoryItem: (itemId: string) => void;

    // New mascot interactions
    petMascot: () => void;
    cleanMascot: () => void;
    putMascotToSleep: () => void;
    trainMascot: () => void;
}
