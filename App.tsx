import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Clock, Timer, Hourglass, Play, Pause, RotateCcw, Settings2, Calendar as CalendarIcon, Sun, Moon, Maximize, Minimize, Plus, X, Globe, Type, Hash, Menu, ChevronLeft, ChevronRight, Circle, Orbit, List, Layers } from 'lucide-react';
import Digit from './components/Digit';
import Separator from './components/Separator';
import AnalogClock from './components/AnalogClock';
import { AppMode, THEMES, DigitValue, Language, UiMode, ClockSize, Lap, CountdownPreset, TimePreset } from './types';

// --- Translations ---
const I18N = {
  en: {
    clock: 'Clock', stopwatch: 'Stopwatch', countdown: 'Countdown',
    start: 'Start', stop: 'Stop', reset: 'Reset', pause: 'Pause', lap: 'Lap',
    day: 'Day', night: 'Night',
    settings: 'Settings', setTime: 'Set Date & Time', syncTime: 'Sync System',
    presets: 'Presets', add: 'Add', clear: 'Clear',
    language: 'Language', theme: 'Theme', size: 'Size',
    hours: 'Hours', mins: 'Mins', secs: 'Secs', ms: 'Ms',
    save: 'Set Time', cancel: 'Cancel',
    timePresets: 'Date-Time Presets',
    errorDuplicate: 'Preset already exists!',
    presetName: 'Preset Name',
    date: 'Date', time: 'Time',
    savePreset: 'Save Preset',
    format: 'Format', style: 'Style',
    digital: 'Digital', analog: 'Analog',
    h12: '12-Hour', h24: '24-Hour',
    noName: 'Unnamed Preset',
    shortcuts: '[Enter] Start/Stop   [Space] Lap   [R] Reset',
    swFormat: 'Stopwatch Format',
    am: 'AM', pm: 'PM',
    duration: 'Duration'
  },
  zh: {
    clock: '时钟', stopwatch: '秒表', countdown: '倒计时',
    start: '开始', stop: '停止', reset: '重置', pause: '暂停', lap: '计次',
    day: '日间', night: '夜间',
    settings: '设置', setTime: '设定日期与时间', syncTime: '同步系统',
    presets: '预设', add: '添加', clear: '清空',
    language: '语言', theme: '主题', size: '尺寸',
    hours: '时', mins: '分', secs: '秒', ms: '毫秒',
    save: '设定时间', cancel: '取消',
    timePresets: '日期时间预设',
    errorDuplicate: '预设已存在!',
    presetName: '预设名称',
    date: '日期', time: '时间',
    savePreset: '保存预设',
    format: '格式', style: '样式',
    digital: '数字', analog: '指针',
    h12: '12小时制', h24: '24小时制',
    noName: '未命名',
    shortcuts: '[Enter] 开始/停止   [Space] 计次   [R] 重置',
    swFormat: '秒表格式',
    am: '上午', pm: '下午',
    duration: '时长'
  },
  ja: {
    clock: '時計', stopwatch: 'ストップウォッチ', countdown: 'タイマー',
    start: '開始', stop: '停止', reset: 'リセット', pause: '一時停止', lap: 'ラップ',
    day: '昼', night: '夜',
    settings: '設定', setTime: '日時設定', syncTime: 'システム同期',
    presets: 'プリセット', add: '追加', clear: 'クリア',
    language: '言語', theme: 'テーマ', size: 'サイズ',
    hours: '時', mins: '分', secs: '秒', ms: 'ミリ秒',
    save: '設定', cancel: 'キャンセル',
    timePresets: '日時プリセット',
    errorDuplicate: 'プリセットは既に存在します!',
    presetName: 'プリセット名',
    date: '日付', time: '時間',
    savePreset: '保存',
    format: '形式', style: 'スタイル',
    digital: 'デジタル', analog: 'アナログ',
    h12: '12時間制', h24: '24時間制',
    noName: '名称未設定',
    shortcuts: '[Enter] 開始/停止   [Space] ラップ   [R] リセット',
    swFormat: '形式',
    am: '午前', pm: '午後',
    duration: '期間'
  },
  ko: {
    clock: '시계', stopwatch: '스톱워치', countdown: '카운트다운',
    start: '시작', stop: '정지', reset: '초기화', pause: '일시정지', lap: '랩',
    day: '주간', night: '야간',
    settings: '설정', setTime: '날짜 및 시간 설정', syncTime: '동기화',
    presets: '프리셋', add: '추가', clear: '삭제',
    language: '언어', theme: '테마', size: '크기',
    hours: '시', mins: '분', secs: '초', ms: '밀리초',
    save: '설정', cancel: '취소',
    timePresets: '날짜/시간 프리셋',
    errorDuplicate: '이미 존재하는 프리셋입니다!',
    presetName: '프리셋 이름',
    date: '날짜', time: '시간',
    savePreset: '프리셋 저장',
    format: '형식', style: '스타일',
    digital: '디지털', analog: '아날로그',
    h12: '12시간', h24: '24시간',
    noName: '이름 없음',
    shortcuts: '[Enter] 시작/정지   [Space] 랩   [R] 초기화',
    swFormat: '스톱워치 형식',
    am: '오전', pm: '오후',
    duration: '기간'
  },
  ru: {
    clock: 'Часы', stopwatch: 'Секундомер', countdown: 'Таймер',
    start: 'Старт', stop: 'Стоп', reset: 'Сброс', pause: 'Пауза', lap: 'Круг',
    day: 'День', night: 'Ночь',
    settings: 'Настройки', setTime: 'Уст. дату и время', syncTime: 'Синхр.',
    presets: 'Пресеты', add: 'Добавить', clear: 'Очистить',
    language: 'Язык', theme: 'Тема', size: 'Размер',
    hours: 'Час', mins: 'Мин', secs: 'Сек', ms: 'Мс',
    save: 'Установить', cancel: 'Отмена',
    timePresets: 'Пресеты',
    errorDuplicate: 'Пресет уже существует!',
    presetName: 'Название',
    date: 'Дата', time: 'Время',
    savePreset: 'Сохр.',
    format: 'Формат', style: 'Стиль',
    digital: 'Цифровые', analog: 'Аналог',
    h12: '12-часовой', h24: '24-часовой',
    noName: 'Без названия',
    shortcuts: '[Enter] Старт/Стоп   [Space] Круг   [R] Сброс',
    swFormat: 'Формат',
    am: 'AM', pm: 'PM',
    duration: 'Продолжительность'
  }
};

const LANGUAGE_NAMES: Record<Language, string> = {
    en: 'English',
    zh: '中文',
    ja: '日本語',
    ko: '한국어',
    ru: 'Русский'
};

type StopwatchFormat = 'mm:ss.ms' | 'mm:ss' | 'hh:mm:ss';

const DEFAULT_COUNTDOWN_PRESETS: CountdownPreset[] = [
  { id: 1, label: '5m', ms: 5 * 60 * 1000 },
  { id: 2, label: '10m', ms: 10 * 60 * 1000 },
  { id: 3, label: '30m', ms: 30 * 60 * 1000 },
];

const DEFAULT_TIME_PRESETS: TimePreset[] = [
  { id: 1, label: 'Start of Day', timestamp: new Date().setHours(9, 0, 0, 0) },
  { id: 2, label: 'Lunch', timestamp: new Date().setHours(12, 0, 0, 0) },
  { id: 3, label: 'Evening', timestamp: new Date().setHours(18, 0, 0, 0) },
];

const SIZE_HEIGHTS: Record<ClockSize, number> = {
  S: 80,
  M: 140,
  L: 220
};

// --- Custom Components ---

const TooltipButton = ({ onClick, icon: Icon, label, active = false, disabled = false, className = '', children }: any) => {
    return (
        <div className="group relative flex flex-col items-center justify-center">
            <button
                onClick={onClick}
                disabled={disabled}
                className={`${className} p-4 rounded-full transition-all relative
                  ${active ? 'bg-blue-500/20 text-blue-500 border border-blue-500/50' : ''}
                  ${disabled ? 'opacity-30 cursor-not-allowed' : 'hover:opacity-80'}
                `}
            >
                {Icon ? <Icon className="w-5 h-5" /> : children}
            </button>
            <div className="absolute top-full mt-2 px-3 py-1 bg-black/90 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-75 whitespace-nowrap z-[60] pointer-events-none border border-white/20">
                {label}
            </div>
        </div>
    );
};

// Simple Calendar Component
const MiniCalendar = ({ date, onChange, theme, uiMode }: { date: Date, onChange: (d: Date) => void, theme: any, uiMode: UiMode }) => {
    const [viewDate, setViewDate] = useState(new Date(date));
    
    const daysInMonth = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 0).getDate();
    const firstDay = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1).getDay();
    
    const changeMonth = (delta: number) => {
        const newDate = new Date(viewDate);
        newDate.setMonth(newDate.getMonth() + delta);
        setViewDate(newDate);
    };

    const handleDayClick = (d: number) => {
        const newDate = new Date(date);
        newDate.setFullYear(viewDate.getFullYear());
        newDate.setMonth(viewDate.getMonth());
        newDate.setDate(d);
        onChange(newDate);
    };

    const isSameDay = (d1: Date, d2: Date) => d1.getDate() === d2.getDate() && d1.getMonth() === d2.getMonth() && d1.getFullYear() === d2.getFullYear();

    return (
        <div className={`p-2 rounded-lg ${uiMode === 'day' ? 'bg-white' : 'bg-[#111]'} select-none`}>
            <div className="flex justify-between items-center mb-2">
                <button onClick={() => changeMonth(-1)} className="p-1 opacity-50 hover:opacity-100"><ChevronLeft className="w-4 h-4"/></button>
                <span className="text-xs font-bold">{viewDate.toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}</span>
                <button onClick={() => changeMonth(1)} className="p-1 opacity-50 hover:opacity-100"><ChevronRight className="w-4 h-4"/></button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-[10px] opacity-50 mb-1">
                {['S','M','T','W','T','F','S'].map((d,i) => <div key={i}>{d}</div>)}
            </div>
            <div className="grid grid-cols-7 gap-1 text-center">
                {Array.from({length: firstDay}).map((_, i) => <div key={`empty-${i}`} />)}
                {Array.from({length: daysInMonth}).map((_, i) => {
                    const d = i + 1;
                    const currentDate = new Date(viewDate.getFullYear(), viewDate.getMonth(), d);
                    const selected = isSameDay(currentDate, date);
                    return (
                        <button 
                            key={d} 
                            onClick={() => handleDayClick(d)}
                            className={`w-6 h-6 rounded flex items-center justify-center text-xs transition-colors
                                ${selected ? 'font-bold text-white' : 'hover:bg-gray-500/20'}
                            `}
                            style={{ backgroundColor: selected ? theme.on : 'transparent' }}
                        >
                            {d}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

// Time Wheel Component
const TimeWheel = ({ value, max, onChange, uiMode, theme }: { value: number, max: number, onChange: (v: number) => void, uiMode: UiMode, theme: any }) => {
    return (
        <div className={`h-40 w-16 overflow-y-auto overflow-x-hidden no-scrollbar rounded-lg ${uiMode === 'day' ? 'bg-white' : 'bg-[#111]'} relative snap-y snap-mandatory`}>
            {Array.from({length: max}).map((_, i) => (
                <button 
                    key={i}
                    onClick={() => onChange(i)}
                    className={`w-full h-8 flex items-center justify-center text-xs snap-center transition-all ${value === i ? 'font-bold scale-110' : 'opacity-30'}`}
                    style={{ color: value === i ? theme.on : undefined }}
                >
                    {i.toString().padStart(2, '0')}
                </button>
            ))}
        </div>
    );
};


function App() {
  const [mode, setMode] = useState<AppMode>(AppMode.CLOCK);
  const [themeName, setThemeName] = useState<string>('RED');
  const [uiMode, setUiMode] = useState<UiMode>('night');
  const [lang, setLang] = useState<Language>('zh'); // Default to Chinese
  const [size, setSize] = useState<ClockSize>('M');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [flash, setFlash] = useState(false);
  
  // Clock Specific Settings
  const [isAnalog, setIsAnalog] = useState(false);
  const [is24Hour, setIs24Hour] = useState(true);

  // Stopwatch Specific Settings
  const [stopwatchFormat, setStopwatchFormat] = useState<StopwatchFormat>('mm:ss.ms');

  const theme = THEMES[themeName];
  const t = I18N[lang];
  const digitHeight = SIZE_HEIGHTS[size];

  // --- Clock State ---
  const [clockOffset, setClockOffset] = useState(0); // Offset in ms
  const [time, setTime] = useState(new Date());
  const [showTimeSettings, setShowTimeSettings] = useState(false);
  const [timePresets, setTimePresets] = useState<TimePreset[]>(DEFAULT_TIME_PRESETS);
  
  // Custom Settings UI State
  const [tempDate, setTempDate] = useState(new Date());
  const [presetName, setPresetName] = useState('');

  // --- Stopwatch State ---
  const [stopwatchMs, setStopwatchMs] = useState(0);
  const [isStopwatchRunning, setIsStopwatchRunning] = useState(false);
  const stopwatchStartRef = useRef<number | null>(null);
  const stopwatchAccumulatedRef = useRef<number>(0);
  const [laps, setLaps] = useState<Lap[]>([]);

  // --- Countdown State ---
  const [countdownMs, setCountdownMs] = useState(0);
  const [countdownInitialMs, setCountdownInitialMs] = useState(60000);
  const [isCountdownRunning, setIsCountdownRunning] = useState(false);
  const countdownEndRef = useRef<number | null>(null);
  const [showCountdownSettings, setShowCountdownSettings] = useState(false);
  const [presets, setPresets] = useState<CountdownPreset[]>(DEFAULT_COUNTDOWN_PRESETS);
  const [inputCdHours, setInputCdHours] = useState(0);
  const [inputCdMinutes, setInputCdMinutes] = useState(1);
  const [inputCdSeconds, setInputCdSeconds] = useState(0);

  // --- Audio & Effects ---
  const audioContextRef = useRef<AudioContext | null>(null);

  const triggerFlash = useCallback(() => {
    setFlash(true);
    setTimeout(() => setFlash(false), 200);
  }, []);

  const playBeep = useCallback((freq = 800, duration = 0.1) => {
    if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const ctx = audioContextRef.current;
    if (ctx.state === 'suspended') ctx.resume();
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    
    osc.start();
    osc.stop(ctx.currentTime + duration);
  }, []);

  // --- Logic Effects ---

  // Initialize Clock Input values on open
  useEffect(() => {
    if (showTimeSettings) {
        setTempDate(new Date(time));
    }
  }, [showTimeSettings]); 

  // Clock Tick
  useEffect(() => {
    if (mode === AppMode.CLOCK) {
      const timer = setInterval(() => {
        setTime(new Date(Date.now() + clockOffset));
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [mode, clockOffset]);

  // Stopwatch Tick
  useEffect(() => {
    let animationFrameId: number;
    const tick = () => {
      if (mode === AppMode.STOPWATCH && isStopwatchRunning && stopwatchStartRef.current) {
        const now = performance.now();
        setStopwatchMs(stopwatchAccumulatedRef.current + (now - stopwatchStartRef.current));
        animationFrameId = requestAnimationFrame(tick);
      }
    };
    if (mode === AppMode.STOPWATCH && isStopwatchRunning) tick();
    return () => cancelAnimationFrame(animationFrameId);
  }, [mode, isStopwatchRunning]);

  // Stopwatch Keyboard Shortcuts
  useEffect(() => {
    if (mode !== AppMode.STOPWATCH) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (e.key === 'Enter') {
          e.preventDefault();
          handleStartStopwatch();
      } else if (e.code === 'Space') {
          e.preventDefault();
          handleLap();
      } else if (e.key.toLowerCase() === 'r') {
          e.preventDefault();
          handleResetStopwatch();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mode, isStopwatchRunning, stopwatchMs]); 

  // Countdown Tick
  useEffect(() => {
    let animationFrameId: number;
    const tick = () => {
      if (mode === AppMode.COUNTDOWN && isCountdownRunning && countdownEndRef.current) {
        const now = Date.now();
        const left = Math.max(0, countdownEndRef.current - now);
        setCountdownMs(left);
        if (left <= 0) {
          setIsCountdownRunning(false);
          setCountdownMs(0);
          playBeep(440, 0.5);
          triggerFlash();
        } else {
          animationFrameId = requestAnimationFrame(tick);
        }
      }
    };
    if (mode === AppMode.COUNTDOWN && isCountdownRunning) tick();
    return () => cancelAnimationFrame(animationFrameId);
  }, [mode, isCountdownRunning, playBeep, triggerFlash]);

  // Fullscreen Handler
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true)).catch(e => console.error(e));
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false));
    }
  };

  // --- Action Handlers ---

  // Clock
  const handleSetTime = () => {
    const now = new Date();
    // Reset seconds to 0 when applying new time
    const newTimeTarget = new Date(tempDate);
    newTimeTarget.setSeconds(0);
    newTimeTarget.setMilliseconds(0);
    
    setClockOffset(newTimeTarget.getTime() - now.getTime());
    setTime(newTimeTarget);
    setShowTimeSettings(false);
    triggerFlash();
  };

  const handleApplyTimePreset = (timestamp: number) => {
    const now = new Date();
    setClockOffset(timestamp - now.getTime());
    setTime(new Date(timestamp));
    triggerFlash();
  };

  const handleAddTimePreset = () => {
    const timestamp = tempDate.getTime();
    const name = presetName.trim() || t.noName;

    const exists = timePresets.some(p => p.timestamp === timestamp || p.label === name);
    if (exists) {
        alert(t.errorDuplicate);
        return;
    }

    const newPreset: TimePreset = {
        id: Date.now(),
        label: name,
        timestamp
    };
    setTimePresets([...timePresets, newPreset]);
    setPresetName(''); 
  };

  const handleDeleteTimePreset = (id: number, e: React.MouseEvent) => {
      e.stopPropagation();
      setTimePresets(timePresets.filter(p => p.id !== id));
  }

  const handleResetTime = () => {
    setClockOffset(0);
    setTime(new Date());
    triggerFlash();
  };

  // Stopwatch
  const handleStartStopwatch = () => {
    triggerFlash();
    setIsStopwatchRunning(prev => {
        if (prev) {
             // Stop
             if (stopwatchStartRef.current) {
                stopwatchAccumulatedRef.current += performance.now() - stopwatchStartRef.current;
             }
             return false;
        } else {
            // Start
            stopwatchStartRef.current = performance.now();
            playBeep(1200, 0.05);
            return true;
        }
    });
  };

  const handleResetStopwatch = () => {
    triggerFlash();
    setIsStopwatchRunning(false);
    setStopwatchMs(0);
    stopwatchAccumulatedRef.current = 0;
    stopwatchStartRef.current = null;
    setLaps([]);
    playBeep(600, 0.1);
  };

  const handleLap = () => {
    setIsStopwatchRunning(running => {
        if (!running) return false;
        triggerFlash();
        const now = performance.now();
        const currentRefTime = stopwatchStartRef.current || now;
        const currentSession = now - currentRefTime;
        const currentTotal = stopwatchAccumulatedRef.current + currentSession;
        
        setLaps(currentLaps => {
            const lastLapTime = currentLaps.length > 0 ? currentLaps[0].time : 0;
            const split = currentTotal - lastLapTime;
            return [{ id: currentLaps.length + 1, time: currentTotal, split }, ...currentLaps];
        });
        return true;
    });
  };

  const toggleStopwatchFormat = () => {
    setStopwatchFormat(prev => {
        if (prev === 'mm:ss.ms') return 'mm:ss';
        if (prev === 'mm:ss') return 'hh:mm:ss';
        return 'mm:ss.ms';
    });
  };

  // Countdown
  const handleStartCountdown = () => {
    triggerFlash();
    if (isCountdownRunning) {
      setIsCountdownRunning(false);
    } else {
      if (countdownMs === 0) {
        const target = Date.now() + countdownInitialMs;
        countdownEndRef.current = target;
        setCountdownMs(countdownInitialMs);
      } else {
        const target = Date.now() + countdownMs;
        countdownEndRef.current = target;
      }
      setIsCountdownRunning(true);
      playBeep(1200, 0.05);
    }
  };

  const handleResetCountdown = () => {
    triggerFlash();
    setIsCountdownRunning(false);
    setCountdownMs(countdownInitialMs);
    countdownEndRef.current = null;
    playBeep(600, 0.1);
  };

  const applyPreset = (ms: number) => {
    setCountdownInitialMs(ms);
    setCountdownMs(ms);
    setIsCountdownRunning(false);
    triggerFlash();
  };

  const addCountdownPreset = () => {
    const ms = (inputCdHours * 3600 + inputCdMinutes * 60 + inputCdSeconds) * 1000;
    if (ms > 0) {
      const parts = [];
      if (inputCdHours > 0) parts.push(`${inputCdHours}h`);
      if (inputCdMinutes > 0) parts.push(`${inputCdMinutes}m`);
      if (inputCdSeconds > 0) parts.push(`${inputCdSeconds}s`);
      
      const label = parts.join(' ') || `${inputCdSeconds}s`;
      const exists = presets.some(p => p.ms === ms);
      if(exists) {
          alert(t.errorDuplicate);
          return;
      }
      
      const newPreset: CountdownPreset = {
        id: Date.now(),
        label,
        ms
      };
      setPresets([...presets, newPreset]);
      applyPreset(ms);
      setShowCountdownSettings(false);
    }
  };

  const deletePreset = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setPresets(presets.filter(p => p.id !== id));
  };


  // --- Render Helpers ---

  const formatMs = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    const msPart = Math.floor(ms % 1000); // 0-999
    return { h, m, s, ms: msPart };
  };

  // Helper for text formatting
  const formatTimeText = (ms: number, fmt: StopwatchFormat) => {
      const { h, m, s, ms: msVal } = formatMs(ms);
      if (fmt === 'hh:mm:ss') {
          return `${h.toString().padStart(2,'0')}:${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}`;
      } else if (fmt === 'mm:ss') {
          return `${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}`;
      } else {
          return `${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}.${msVal.toString().padStart(3,'0')}`;
      }
  };

  const getDisplayDigits = () => {
    let h = 0, m = 0, s = 0, ms = 0;
    const d = (n: number) => [Math.floor(n / 10) as DigitValue, (n % 10) as DigitValue];
    
    if (mode === AppMode.CLOCK) {
      h = time.getHours();
      m = time.getMinutes();
      s = time.getSeconds();
      
      if (!is24Hour) {
          h = h % 12 || 12;
      }
      return { g1: d(h), g2: d(m), g3: d(s), g3Extra: null, l: [t.hours, t.mins, t.secs] };

    } else if (mode === AppMode.STOPWATCH) {
      ({ h, m, s, ms } = formatMs(stopwatchMs));
      
      if (stopwatchFormat === 'hh:mm:ss') {
         return { g1: d(h), g2: d(m), g3: d(s), g3Extra: null, l: [t.hours, t.mins, t.secs] };
      } else if (stopwatchFormat === 'mm:ss') {
         return { g1: [null, null], g2: d(m), g3: d(s), g3Extra: null, l: ['', t.mins, t.secs] };
      } else {
         // Default: mm:ss.ms (3 digits)
         // g3 needs 3 digits
         const ms1 = Math.floor(ms / 100) as DigitValue;
         const ms2 = Math.floor((ms % 100) / 10) as DigitValue;
         const ms3 = (ms % 10) as DigitValue;
         
         return { g1: d(m), g2: d(s), g3: [ms1, ms2], g3Extra: ms3, l: [t.mins, t.secs, t.ms] };
      }

    } else if (mode === AppMode.COUNTDOWN) {
      const totalSeconds = Math.ceil(countdownMs / 1000);
      h = Math.floor(totalSeconds / 3600);
      m = Math.floor((totalSeconds % 3600) / 60);
      s = totalSeconds % 60;
      return { g1: d(h), g2: d(m), g3: d(s), g3Extra: null, l: [t.hours, t.mins, t.secs] };
    }
    
    return { g1: d(0), g2: d(0), g3: d(0), g3Extra: null, l: ['','',''] };
  };

  const { g1, g2, g3, g3Extra, l } = getDisplayDigits();
  const blinkSeparator = mode === AppMode.CLOCK ? (time.getSeconds() % 2 === 0) : true;
  const isAm = time.getHours() < 12;

  // UI Theme Classes
  const bgClass = uiMode === 'day' ? 'bg-[#e3e3e3]' : 'bg-[#050505]';
  const textClass = uiMode === 'day' ? 'text-gray-900' : 'text-white';
  const containerClass = uiMode === 'day' ? 'bg-[#f0f0f0] border-gray-300 shadow-2xl' : 'bg-[#0a0a0a] border-[#1a1a1a] shadow-[0_0_50px_rgba(0,0,0,0.8),inset_0_0_20px_rgba(0,0,0,1)]';
  
  // Digit Background: Always dark for the "LED Panel" look, even in day mode
  const digitPanelClass = 'bg-[#050505] border-[#111] shadow-[inset_0_0_20px_rgba(0,0,0,1)]'; 
  const controlBgClass = uiMode === 'day' ? 'bg-white border-gray-200 shadow-sm' : 'bg-[#111] border-[#222]';


  return (
    <div className={`min-h-screen ${bgClass} ${textClass} flex overflow-hidden relative transition-colors duration-500`}>
      
      {/* Top Left Logo (Fixed) */}
      <div className="fixed top-6 left-8 z-50">
        <h1 className="text-xl font-bold tracking-tighter flex items-center gap-2">
           <div className={`w-3 h-3 rounded-full animate-pulse`} style={{ background: theme.on, boxShadow: `0 0 10px ${theme.glow}` }}></div>
           CHRONO<span style={{ color: theme.on }}>LED</span>
        </h1>
      </div>

      {/* Top Right Controls */}
      <div className="fixed top-4 right-4 z-50 flex gap-2">
         {/* Language */}
         <div className="relative group">
             <button className={`p-2 rounded-lg ${uiMode === 'day' ? 'bg-white shadow' : 'bg-[#222]'} hover:opacity-80`}>
                 <Globe className="w-5 h-5" />
             </button>
             <div className={`absolute right-0 top-full mt-2 w-32 py-1 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all ${uiMode === 'day' ? 'bg-white' : 'bg-[#222]'}`}>
                 {(['en', 'zh', 'ja', 'ko', 'ru'] as Language[]).map(l => (
                     <button key={l} onClick={() => setLang(l)} className="block w-full text-left px-4 py-2 text-xs hover:opacity-50 uppercase">
                         {LANGUAGE_NAMES[l]}
                     </button>
                 ))}
             </div>
         </div>

         <button 
            onClick={() => setUiMode(uiMode === 'day' ? 'night' : 'day')}
            className={`p-2 rounded-lg ${uiMode === 'day' ? 'bg-white shadow' : 'bg-[#222]'} hover:opacity-80`}
         >
            {uiMode === 'day' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
         </button>

         <button onClick={toggleFullscreen} className={`p-2 rounded-lg ${uiMode === 'day' ? 'bg-white shadow' : 'bg-[#222]'} hover:opacity-80`}>
            {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
         </button>
      </div>

      {/* --- MAIN CONTENT --- */}
      <main className={`flex-1 flex flex-col items-center justify-start pt-[25vh] p-4 overflow-y-auto relative`}>
        
         {/* Background Glows (Dynamic) */}
         <div className="absolute inset-0 pointer-events-none overflow-hidden fixed">
             <div 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] opacity-[0.05] blur-[100px] rounded-full transition-colors duration-1000"
                style={{ backgroundColor: theme.glow }}
             ></div>
         </div>

         {/* --- NEW LAYOUT CONTAINER --- */}
         <div className="flex items-center gap-8 z-10">

            {/* LEFT: Color Picker Vertical */}
            <div className={`flex flex-col gap-3 py-4 px-3 rounded-full ${uiMode === 'day' ? 'bg-white/50 shadow-sm border border-white/60' : 'bg-black/20 border border-white/5'}`}>
               {Object.keys(THEMES).map(k => (
                    <button 
                        key={k}
                        onClick={() => setThemeName(k)}
                        className={`w-6 h-6 rounded-full transition-all relative group`}
                        style={{ 
                            backgroundColor: THEMES[k].on,
                            boxShadow: themeName === k ? `0 0 10px ${THEMES[k].glow}` : 'none',
                            border: themeName === k ? `2px solid ${uiMode === 'day' ? '#000' : '#fff'}` : '2px solid transparent'
                        }}
                    >
                         {/* Tooltip */}
                        <span className="absolute left-full ml-2 px-2 py-1 bg-black text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                            {THEMES[k].label}
                        </span>
                    </button>
                ))}
            </div>

            {/* CENTER: Main Controls & Clock */}
            <div className="flex flex-col items-center gap-6">
                
                {/* Top Mode Switcher */}
                <div className={`flex p-1 rounded-xl ${uiMode === 'day' ? 'bg-white shadow-sm border border-gray-200' : 'bg-[#111] border border-[#222]'}`}>
                    {[AppMode.CLOCK, AppMode.STOPWATCH, AppMode.COUNTDOWN].map(m => (
                    <button 
                        key={m}
                        onClick={() => setMode(m)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all font-bold text-xs uppercase tracking-wider
                        ${mode === m 
                            ? (uiMode === 'day' ? 'bg-gray-200 text-black' : 'bg-[#222] text-white shadow-sm') 
                            : 'opacity-50 hover:opacity-80'}`}
                    >
                        {m === AppMode.CLOCK && <Clock className="w-3 h-3" />}
                        {m === AppMode.STOPWATCH && <Timer className="w-3 h-3" />}
                        {m === AppMode.COUNTDOWN && <Hourglass className="w-3 h-3" />}
                        {t[m.toLowerCase() as keyof typeof t]}
                    </button>
                    ))}
                </div>

                {/* Main Clock Container */}
                <div className={`relative p-8 rounded-3xl ${containerClass} flex flex-col items-center transition-all duration-300`}>
                    {/* Clock Header Info */}
                    {mode === AppMode.CLOCK && (
                        <div className="w-full flex justify-between items-center mb-6 opacity-60 font-mono text-sm tracking-widest uppercase">
                            <div className="flex items-center gap-2">
                                <CalendarIcon className="w-4 h-4" />
                                {time.toLocaleDateString(lang, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                            </div>
                        </div>
                    )}

                    {/* THE VISUALIZATION */}
                    <div className="transition-all duration-300 relative">
                        {mode === AppMode.CLOCK && isAnalog ? (
                            <AnalogClock time={time} size={digitHeight * 2.5} theme={theme} flash={flash} />
                        ) : (
                            // DIGITAL DISPLAY PANEL - ALWAYS BLACK BG
                            <div className={`relative flex items-end gap-2 md:gap-4 ${digitPanelClass} p-6 rounded-2xl`}>
                                {/* Group 1 */}
                                {(g1[0] !== null || g1[1] !== null) && (
                                    <div className="flex flex-col items-center gap-4">
                                        <div className="flex">
                                            <Digit value={g1[0]} theme={theme} height={digitHeight} flash={flash} />
                                            <Digit value={g1[1]} theme={theme} height={digitHeight} flash={flash} />
                                        </div>
                                        <span className="text-xs font-bold tracking-widest opacity-40 uppercase text-white">{l[0]}</span>
                                    </div>
                                )}

                                {/* Separator 1 */}
                                {(g1[0] !== null || g1[1] !== null) && (
                                    <Separator active={blinkSeparator} theme={theme} height={digitHeight} flash={flash} />
                                )}

                                {/* Group 2 */}
                                <div className="flex flex-col items-center gap-4">
                                    <div className="flex">
                                        <Digit value={g2[0]} theme={theme} height={digitHeight} flash={flash} />
                                        <Digit value={g2[1]} theme={theme} height={digitHeight} flash={flash} />
                                    </div>
                                    <span className="text-xs font-bold tracking-widest opacity-40 uppercase text-white">{l[1]}</span>
                                </div>

                                <Separator active={blinkSeparator} theme={theme} height={digitHeight} flash={flash} />

                                {/* Group 3 */}
                                <div className="flex flex-col items-center gap-4">
                                    <div className="flex">
                                        <Digit value={g3[0]} theme={theme} height={digitHeight} flash={flash} />
                                        <Digit value={g3[1]} theme={theme} height={digitHeight} flash={flash} />
                                        {g3Extra !== null && (
                                        <Digit value={g3Extra} theme={theme} height={digitHeight} flash={flash} />
                                        )}
                                    </div>
                                    <span className="text-xs font-bold tracking-widest opacity-40 uppercase text-white">{l[2]}</span>
                                </div>
                                
                                {/* AM/PM Indicator INSIDE Black Frame */}
                                {mode === AppMode.CLOCK && !is24Hour && !isAnalog && (
                                    <div 
                                        className="absolute right-4 bottom-4 font-mono text-xl font-bold"
                                        style={{ 
                                            color: theme.on,
                                            textShadow: `0 0 10px ${theme.glow}` 
                                        }}
                                    >
                                        {isAm ? t.am : t.pm}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* --- CONTROLS AREA --- */}
                    <div className="mt-8 w-full flex flex-col items-center gap-6 relative min-h-[60px]">
                        
                        {/* Clock Controls */}
                        {mode === AppMode.CLOCK && (
                            <div className="relative">
                                <div className="flex gap-4">
                                    <TooltipButton 
                                        onClick={() => setShowTimeSettings(!showTimeSettings)}
                                        label={t.setTime}
                                        icon={Settings2}
                                        className={controlBgClass}
                                    />
                                    <TooltipButton 
                                        onClick={handleResetTime}
                                        label={t.syncTime}
                                        icon={RotateCcw}
                                        className={controlBgClass}
                                    />
                                    
                                    <TooltipButton 
                                        onClick={() => setIsAnalog(!isAnalog)} 
                                        label={isAnalog ? t.digital : t.analog}
                                        className={controlBgClass}
                                    >
                                        {isAnalog ? <Hash className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                                    </TooltipButton>
                                    
                                    {!isAnalog && (
                                        <TooltipButton 
                                            onClick={() => setIs24Hour(!is24Hour)} 
                                            label={is24Hour ? t.h12 : t.h24}
                                            className={controlBgClass}
                                        >
                                            {is24Hour ? <Orbit className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                                        </TooltipButton>
                                    )}
                                </div>
                                
                                {/* Settings Popup */}
                                {showTimeSettings && (
                                    <div 
                                        onMouseLeave={() => setShowTimeSettings(false)}
                                        className={`absolute bottom-full mb-4 left-1/2 -translate-x-1/2 ${controlBgClass} p-6 rounded-2xl shadow-2xl z-50 flex flex-col gap-6 w-[340px] animate-in fade-in zoom-in-95`}
                                    >
                                        <div className="flex gap-4">
                                            <div className="flex-1">
                                                <label className="text-[10px] uppercase opacity-50 block mb-2 font-bold">{t.date}</label>
                                                <MiniCalendar 
                                                    date={tempDate} 
                                                    onChange={(d) => {
                                                        const newDate = new Date(d);
                                                        newDate.setHours(tempDate.getHours());
                                                        newDate.setMinutes(tempDate.getMinutes());
                                                        setTempDate(newDate);
                                                    }} 
                                                    theme={theme}
                                                    uiMode={uiMode}
                                                />
                                            </div>
                                            <div className="w-24 flex flex-col">
                                                <label className="text-[10px] uppercase opacity-50 block mb-2 font-bold">{t.time}</label>
                                                <div className="flex gap-1 h-40">
                                                    <TimeWheel 
                                                        value={tempDate.getHours()} 
                                                        max={24} 
                                                        onChange={(h) => {
                                                            const newDate = new Date(tempDate);
                                                            newDate.setHours(h);
                                                            newDate.setSeconds(0); 
                                                            setTempDate(newDate);
                                                        }}
                                                        uiMode={uiMode}
                                                        theme={theme}
                                                    />
                                                    <div className="flex items-center font-bold opacity-30">:</div>
                                                    <TimeWheel 
                                                        value={tempDate.getMinutes()} 
                                                        max={60} 
                                                        onChange={(m) => {
                                                            const newDate = new Date(tempDate);
                                                            newDate.setMinutes(m);
                                                            newDate.setSeconds(0); 
                                                            setTempDate(newDate);
                                                        }}
                                                        uiMode={uiMode}
                                                        theme={theme}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className="space-y-3">
                                            <div>
                                                <label className="text-[10px] uppercase opacity-50 block mb-1 font-bold">{t.presetName}</label>
                                                <input 
                                                    type="text" 
                                                    placeholder={t.noName}
                                                    value={presetName} 
                                                    onChange={(e) => setPresetName(e.target.value)}
                                                    className={`w-full p-2 rounded ${uiMode === 'day' ? 'bg-gray-100' : 'bg-black'} text-center outline-none focus:ring-1 focus:ring-blue-500`}
                                                />
                                            </div>
                                            <div className="flex gap-2 pt-2 border-t border-gray-700/20">
                                                <button onClick={handleSetTime} className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-2 rounded-lg text-xs font-bold uppercase">{t.save}</button>
                                                <button onClick={handleAddTimePreset} className="flex-1 bg-green-600 hover:bg-green-500 text-white py-2 rounded-lg text-xs font-bold uppercase">{t.savePreset}</button>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Stopwatch Controls */}
                        {mode === AppMode.STOPWATCH && (
                            <div className="flex gap-4">
                                <TooltipButton 
                                    onClick={handleStartStopwatch}
                                    label={isStopwatchRunning ? t.stop : t.start}
                                    className={isStopwatchRunning 
                                        ? 'bg-red-500/10 text-red-500 border border-red-500/50' 
                                        : 'bg-green-500/10 text-green-500 border border-green-500/50'}
                                >
                                    {isStopwatchRunning ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
                                </TooltipButton>

                                <TooltipButton 
                                    onClick={handleLap}
                                    disabled={!isStopwatchRunning}
                                    label={t.lap}
                                    icon={Hash}
                                    className="bg-blue-500/10 text-blue-500 border border-blue-500/50"
                                />

                                <TooltipButton 
                                    onClick={toggleStopwatchFormat}
                                    label={t.swFormat}
                                    className={controlBgClass}
                                >
                                    {stopwatchFormat === 'mm:ss.ms' ? <Layers className="w-5 h-5" /> : (stopwatchFormat === 'hh:mm:ss' ? <Clock className="w-5 h-5"/> : <List className="w-5 h-5" />)}
                                </TooltipButton>

                                <TooltipButton 
                                    onClick={handleResetStopwatch}
                                    label={t.reset}
                                    icon={RotateCcw}
                                    className={controlBgClass}
                                >
                                    <RotateCcw className="w-5 h-5" />
                                </TooltipButton>

                                {/* Hint for shortcuts */}
                                <div className="absolute top-full mt-2 text-[10px] opacity-40 font-mono whitespace-nowrap text-center w-full">
                                {t.shortcuts}
                                </div>
                            </div>
                        )}

                        {/* Countdown Controls */}
                        {mode === AppMode.COUNTDOWN && (
                            <div className="relative flex gap-4">
                                <TooltipButton 
                                    onClick={handleStartCountdown}
                                    label={isCountdownRunning ? t.pause : t.start}
                                    className={isCountdownRunning 
                                        ? 'bg-red-500/10 text-red-500 border border-red-500/50' 
                                        : 'bg-green-500/10 text-green-500 border border-green-500/50'}
                                >
                                    {isCountdownRunning ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
                                </TooltipButton>

                                <TooltipButton 
                                    onClick={handleResetCountdown}
                                    label={t.reset}
                                    icon={RotateCcw}
                                    className={controlBgClass}
                                >
                                    <RotateCcw className="w-5 h-5" />
                                </TooltipButton>

                                <TooltipButton 
                                    onClick={() => setShowCountdownSettings(!showCountdownSettings)}
                                    label={t.add}
                                    icon={Plus}
                                    className={controlBgClass}
                                />

                                {/* Countdown Settings Popup */}
                                {showCountdownSettings && (
                                    <div 
                                        onMouseLeave={() => setShowCountdownSettings(false)}
                                        className={`absolute bottom-full mb-4 left-1/2 -translate-x-1/2 ${controlBgClass} p-6 rounded-2xl shadow-2xl z-50 flex flex-col gap-6 w-[300px] animate-in fade-in zoom-in-95`}
                                    >
                                        <div className="flex flex-col items-center">
                                             <label className="text-[10px] uppercase opacity-50 block mb-2 font-bold">{t.duration}</label>
                                             <div className="flex gap-1 h-40">
                                                <TimeWheel 
                                                    value={inputCdHours} 
                                                    max={100} 
                                                    onChange={setInputCdHours}
                                                    uiMode={uiMode}
                                                    theme={theme}
                                                />
                                                <div className="flex items-center font-bold opacity-30">:</div>
                                                <TimeWheel 
                                                    value={inputCdMinutes} 
                                                    max={60} 
                                                    onChange={setInputCdMinutes}
                                                    uiMode={uiMode}
                                                    theme={theme}
                                                />
                                                <div className="flex items-center font-bold opacity-30">:</div>
                                                <TimeWheel 
                                                    value={inputCdSeconds} 
                                                    max={60} 
                                                    onChange={setInputCdSeconds}
                                                    uiMode={uiMode}
                                                    theme={theme}
                                                />
                                             </div>
                                        </div>
                                        
                                        <div className="flex gap-2 pt-2 border-t border-gray-700/20">
                                            <button onClick={addCountdownPreset} className="flex-1 bg-green-600 hover:bg-green-500 text-white py-2 rounded-lg text-xs font-bold uppercase">{t.savePreset}</button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* RIGHT: Size Slider Vertical */}
            <div className={`flex flex-col gap-1 py-1 px-1 rounded-full ${uiMode === 'day' ? 'bg-white/50 shadow-sm border border-white/60' : 'bg-black/20 border border-white/5'}`}>
                {(['L', 'M', 'S'] as ClockSize[]).map((s) => (
                    <button
                        key={s}
                        onClick={() => setSize(s)}
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all relative group
                            ${size === s ? (uiMode === 'day' ? 'bg-white shadow text-black' : 'bg-[#333] text-white shadow') : 'opacity-40 hover:opacity-100'}
                        `}
                    >
                        {s}
                        {/* Tooltip */}
                        <span className="absolute right-full mr-2 px-2 py-1 bg-black text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                            {t.size}: {s}
                        </span>
                    </button>
                ))}
            </div>

         </div>

         {/* --- EXTENDED CONTROLS / PRESETS / LAPS --- */}
         <div className="w-full max-w-2xl mt-8 z-10 flex flex-col gap-4">
             {/* Stopwatch Laps */}
             {mode === AppMode.STOPWATCH && laps.length > 0 && (
                <div className={`w-full max-h-64 overflow-y-auto ${containerClass} rounded-2xl p-4 custom-scrollbar animate-in slide-in-from-bottom-4`}>
                    <div className="grid grid-cols-3 gap-2 text-sm font-bold opacity-50 px-4 py-2 uppercase border-b border-gray-700">
                        <span>#</span>
                        <span>Time</span>
                        <span>Split</span>
                    </div>
                    {laps.map((lap) => {
                        return (
                            <div key={lap.id} className="grid grid-cols-3 gap-2 text-2xl font-mono px-4 py-2 border-b border-gray-700/30 last:border-0">
                                <span className="opacity-50 text-sm">#{lap.id}</span>
                                <span>{formatTimeText(lap.time, stopwatchFormat)}</span>
                                <span className="text-blue-500">+{formatTimeText(lap.split, stopwatchFormat)}</span>
                            </div>
                        )
                    })}
                </div>
            )}

            {/* Countdown Presets */}
            {mode === AppMode.COUNTDOWN && (
                <div className="flex flex-col items-center gap-4 animate-in slide-in-from-bottom-4">
                    <div className="flex flex-wrap justify-center gap-2">
                        {presets.map(p => (
                            <div 
                                key={p.id}
                                onClick={() => applyPreset(p.ms)}
                                className={`group relative cursor-pointer px-6 py-3 rounded-lg border ${uiMode === 'day' ? 'border-gray-300 bg-white hover:bg-gray-200' : 'border-[#333] bg-[#111] hover:bg-[#222]'} transition-all`}
                            >
                                <span className="font-mono font-bold text-lg">{p.label}</span>
                                <button 
                                    onClick={(e) => deletePreset(p.id, e)}
                                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <X className="w-3 h-3" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Time Presets (Updated Display) */}
            {mode === AppMode.CLOCK && (
                <div className="flex flex-col items-center gap-4 animate-in slide-in-from-bottom-4 w-full">
                    <label className="text-xs font-bold uppercase opacity-40 tracking-widest">{t.timePresets}</label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full">
                        {timePresets.map(p => {
                            const date = new Date(p.timestamp);
                            return (
                                <div 
                                    key={p.id}
                                    onClick={() => handleApplyTimePreset(p.timestamp)}
                                    className={`group relative cursor-pointer px-4 py-4 rounded-xl border flex justify-between items-center ${uiMode === 'day' ? 'border-gray-300 bg-white hover:bg-gray-100' : 'border-[#333] bg-[#111] hover:bg-[#222]'} transition-all`}
                                >
                                    <div className="flex flex-col items-start">
                                        <span className="font-bold text-lg" style={{ color: theme.on }}>{p.label}</span>
                                        <div className="text-xs opacity-60 font-mono mt-1 flex gap-2">
                                            <span>{date.toLocaleDateString()}</span>
                                            <span>{date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                                        </div>
                                    </div>
                                    <button 
                                        onClick={(e) => handleDeleteTimePreset(p.id, e)}
                                        className="bg-red-500/10 text-red-500 rounded p-1 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500 hover:text-white"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
         </div>

      </main>
    </div>
  );
}

export default App;