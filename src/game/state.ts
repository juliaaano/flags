import { useReducer, useEffect } from 'react';
import { COUNTRIES, type Country } from '../data/countries';
import { getAvailableFlags, generateOptions, getUnlockedTiers } from './logic';
import { saveState, loadState, clearState } from './persistence';

export interface GameState {
  conquered: string[];
  currentFlag: Country | null;
  currentOptions: Country[];
  unlockedTiers: number[];
}

type GameAction =
  | { type: 'SET_NEXT_FLAG'; flag: Country; options: Country[] }
  | { type: 'ANSWER_CORRECT' }
  | { type: 'COMPLETE' }
  | { type: 'RESET'; flag: Country; options: Country[] };

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'SET_NEXT_FLAG':
      return {
        ...state,
        currentFlag: action.flag,
        currentOptions: action.options,
      };
    case 'ANSWER_CORRECT': {
      const conquered = [...state.conquered, state.currentFlag!.code];
      return {
        ...state,
        conquered,
        unlockedTiers: getUnlockedTiers(new Set(conquered)),
      };
    }
    case 'COMPLETE':
      return { ...state, currentFlag: null, currentOptions: [] };
    case 'RESET':
      return {
        conquered: [],
        currentFlag: action.flag,
        currentOptions: action.options,
        unlockedTiers: [1],
      };
  }
}

function pickNextFlag(conquered: string[], unlockedTiers: number[]): { flag: Country; options: Country[] } | null {
  const conqueredSet = new Set(conquered);
  let available = getAvailableFlags(conqueredSet, unlockedTiers);

  if (available.length === 0) {
    const newTiers = getUnlockedTiers(conqueredSet);
    available = getAvailableFlags(conqueredSet, newTiers);
    if (available.length === 0) return null;
  }

  const flag = available[Math.floor(Math.random() * available.length)];
  const pool = COUNTRIES.filter(c => unlockedTiers.includes(c.tier));
  const options = generateOptions(flag, pool);
  return { flag, options };
}

function getInitialState(): GameState {
  const saved = loadState();
  const conquered = saved ?? [];
  const conqueredSet = new Set(conquered);
  const unlockedTiers = getUnlockedTiers(conqueredSet);

  const next = pickNextFlag(conquered, unlockedTiers);
  if (!next) {
    return { conquered, currentFlag: null, currentOptions: [], unlockedTiers };
  }

  return {
    conquered,
    currentFlag: next.flag,
    currentOptions: next.options,
    unlockedTiers,
  };
}

export function useGameState() {
  const [state, dispatch] = useReducer(gameReducer, null, getInitialState);

  useEffect(() => {
    if (state.conquered.length > 0) {
      saveState(state.conquered, state.currentFlag?.code ?? null);
    }
  }, [state.conquered, state.currentFlag]);

  function loadNextFlag(): boolean {
    const next = pickNextFlag(state.conquered, state.unlockedTiers);
    if (!next) {
      dispatch({ type: 'COMPLETE' });
      return false;
    }
    dispatch({ type: 'SET_NEXT_FLAG', flag: next.flag, options: next.options });
    return true;
  }

  function answerCorrect(): { tierUnlocked: string | null } {
    const previousLength = state.unlockedTiers.length;
    const newConquered = [...state.conquered, state.currentFlag!.code];
    const newTiers = getUnlockedTiers(new Set(newConquered));

    dispatch({ type: 'ANSWER_CORRECT' });

    if (newTiers.length > previousLength) {
      const tierNames: Record<number, string> = { 2: 'Medium', 3: 'Expert' };
      return { tierUnlocked: tierNames[newTiers[newTiers.length - 1]] ?? null };
    }
    return { tierUnlocked: null };
  }

  function reset(): void {
    clearState();
    const unlockedTiers = [1];
    const next = pickNextFlag([], unlockedTiers);
    if (next) {
      dispatch({ type: 'RESET', flag: next.flag, options: next.options });
    }
  }

  return { state, loadNextFlag, answerCorrect, reset };
}
