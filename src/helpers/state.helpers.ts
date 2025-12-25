import { SetStateAction, Dispatch } from 'react';

export function createPropertyUpdater<S, K extends keyof S>(
  setState: Dispatch<SetStateAction<S>>,
  key: K
): (value: S[K]) => void {
  return (value: S[K]) => {
    setState((prev) => ({ ...prev, [key]: value }));
  };
}