import { AnalysisResult, HistoryItem } from "../types";

const HISTORY_KEY = 'deepfake_analysis_history';
const MAX_HISTORY_ITEMS = 20;

export const addToHistory = (result: AnalysisResult, fileName: string): void => {
    try {
        const history = getHistory();
        
        const newItem: HistoryItem = {
            ...result,
            id: crypto.randomUUID(),
            timestamp: Date.now(),
            fileName: fileName
        };

        // Add to beginning of array
        const newHistory = [newItem, ...history];

        // Limit size
        if (newHistory.length > MAX_HISTORY_ITEMS) {
            newHistory.length = MAX_HISTORY_ITEMS;
        }

        localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
    } catch (error) {
        console.error("Failed to save history to localStorage", error);
    }
};

export const getHistory = (): HistoryItem[] => {
    try {
        const stored = localStorage.getItem(HISTORY_KEY);
        if (!stored) return [];
        return JSON.parse(stored);
    } catch (error) {
        console.error("Failed to load history", error);
        return [];
    }
};

export const clearHistory = (): void => {
    localStorage.removeItem(HISTORY_KEY);
};

export const deleteHistoryItem = (id: string): HistoryItem[] => {
    const history = getHistory();
    const newHistory = history.filter(item => item.id !== id);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
    return newHistory;
};