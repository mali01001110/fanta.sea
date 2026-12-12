import { useCallback, useRef, type KeyboardEvent } from 'react';

type Orientation = 'horizontal' | 'vertical' | 'both';

interface RovingItemProps {
  ref: (element: HTMLButtonElement | null) => void;
  tabIndex: number;
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
  onClick: () => void;
}

const KEYS: Record<Orientation, { next: string[]; prev: string[] }> = {
  horizontal: { next: ['ArrowRight'], prev: ['ArrowLeft'] },
  vertical: { next: ['ArrowDown'], prev: ['ArrowUp'] },
  both: { next: ['ArrowRight', 'ArrowDown'], prev: ['ArrowLeft', 'ArrowUp'] },
};

/**
 * Roving tabindex for ARIA tablists and radiogroups: one tab stop, arrows move and select,
 * Home/End jump to the ends. Selection follows focus (automatic activation).
 */
export function useRovingTabs<T extends string>(
  ids: readonly T[],
  selected: T,
  onSelect: (id: T) => void,
  orientation: Orientation = 'both',
): (id: T, index: number) => RovingItemProps {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const move = useCallback(
    (index: number) => {
      onSelect(ids[index]);
      refs.current[index]?.focus();
    },
    [ids, onSelect],
  );

  return useCallback(
    (id: T, index: number): RovingItemProps => ({
      ref: (element) => {
        refs.current[index] = element;
      },
      tabIndex: id === selected ? 0 : -1,
      onClick: () => onSelect(id),
      onKeyDown: (event) => {
        const last = ids.length - 1;
        const keys = KEYS[orientation];
        let next: number | null = null;
        if (keys.next.includes(event.key)) next = index === last ? 0 : index + 1;
        else if (keys.prev.includes(event.key)) next = index === 0 ? last : index - 1;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = last;
        if (next === null) return;
        event.preventDefault();
        move(next);
      },
    }),
    [ids, selected, onSelect, orientation, move],
  );
}
