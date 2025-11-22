import { useState, useEffect, useRef } from 'react';
import { AppState } from 'react-native';

type TimerMode = 'FOCUS' | 'SHORT_BREAK' | 'LONG_BREAK';

interface UseTimerProps {
    onComplete: (mode: TimerMode) => void;
    onBreak: () => void;
}

export const useTimer = ({ onComplete, onBreak }: UseTimerProps) => {
    const [mode, setMode] = useState<TimerMode>('FOCUS');
    const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
    const [isActive, setIsActive] = useState(false);
    const [initialTime, setInitialTime] = useState(25 * 60);

    const appState = useRef(AppState.currentState);

    useEffect(() => {
        let interval: NodeJS.Timeout;

        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
            onComplete(mode);
        }

        return () => clearInterval(interval);
    }, [isActive, timeLeft, mode, onComplete]);

    // Handle background/foreground state to detect "breaking focus"
    useEffect(() => {
        const subscription = AppState.addEventListener('change', nextAppState => {
            if (
                appState.current.match(/active/) &&
                nextAppState.match(/inactive|background/)
            ) {
                if (isActive && mode === 'FOCUS') {
                    // User left the app during focus!
                    setIsActive(false);
                    onBreak();
                }
            }
            appState.current = nextAppState;
        });

        return () => {
            subscription.remove();
        };
    }, [isActive, mode, onBreak]);

    const startTimer = () => setIsActive(true);
    const pauseTimer = () => setIsActive(false);
    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(initialTime);
    };

    const setDuration = (minutes: number) => {
        const seconds = minutes * 60;
        setInitialTime(seconds);
        setTimeLeft(seconds);
    };

    return {
        mode,
        setMode,
        timeLeft,
        isActive,
        startTimer,
        pauseTimer,
        resetTimer,
        setDuration,
    };
};
