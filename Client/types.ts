import React from 'react';

export enum MediaType {
    IMAGE = 'IMAGE',
    VIDEO = 'VIDEO',
    AUDIO = 'AUDIO'
}

export interface AnalysisResult {
    isDeepfake: boolean;
    confidenceScore: number; // 0 to 100
    indicators: string[]; // List of signs detected
    detailedAnalysis: string;
    mediaType: MediaType;
}

export interface HistoryItem extends AnalysisResult {
    id: string;
    timestamp: number;
    fileName: string;
}

export interface GenerationResult {
    url: string;
    type: MediaType;
    prompt: string;
}

export interface NavItem {
    id: string;
    label: string;
    icon: React.ReactNode;
}