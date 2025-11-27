export enum AppMode {
  CLOCK = 'CLOCK',
  STOPWATCH = 'STOPWATCH',
  COUNTDOWN = 'COUNTDOWN',
}

export type DigitValue = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | null; // null for blank

export interface SegmentProps {
  active: boolean;
  type: 'horizontal' | 'vertical';
  className?: string;
  colorTheme: ColorTheme;
}

export interface ColorTheme {
  on: string;
  off: string;
  glow: string;
  label: string;
}

export type Language = 'en' | 'zh' | 'ja' | 'ko' | 'ru';
export type UiMode = 'day' | 'night';
export type ClockSize = 'S' | 'M' | 'L';

export interface Lap {
  id: number;
  time: number; // total time at lap
  split: number; // time since last lap
}

export interface CountdownPreset {
  id: number;
  label: string;
  ms: number;
}

export interface TimePreset {
  id: number;
  label: string;
  timestamp: number; // Full date-time
}

export const THEMES: Record<string, ColorTheme> = {
  RED: {
    on: '#ff1a1a',
    off: '#2a0505',
    glow: 'rgba(255, 0, 0, 0.6)',
    label: 'Red'
  },
  GREEN: {
    on: '#00ff41',
    off: '#001f05',
    glow: 'rgba(0, 255, 65, 0.6)',
    label: 'Green'
  },
  BLUE: {
    on: '#00f7ff',
    off: '#001a1c',
    glow: 'rgba(0, 247, 255, 0.6)',
    label: 'Cyber'
  },
  AMBER: {
    on: '#ffae00',
    off: '#261a00',
    glow: 'rgba(255, 174, 0, 0.6)',
    label: 'Amber'
  },
  PURPLE: {
    on: '#d000ff',
    off: '#22002b',
    glow: 'rgba(208, 0, 255, 0.6)',
    label: 'Purple'
  },
  WHITE: {
    on: '#ffffff',
    off: '#1a1a1a',
    glow: 'rgba(255, 255, 255, 0.6)',
    label: 'White'
  }
};