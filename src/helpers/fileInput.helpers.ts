import { ChangeEvent, RefObject } from 'react';

export function triggerFileInput(inputRef: RefObject<HTMLInputElement>): void {
  inputRef.current?.click();
}

export function createFileChangeHandler(
  onFileSelect: (file: File) => void
): (event: ChangeEvent<HTMLInputElement>) => void {
  return (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };
}