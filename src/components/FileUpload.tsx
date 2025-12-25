import { useRef } from 'react';
import { FileUploadProps } from '../types';
import { Button } from './ui';
import { createFileChangeHandler, triggerFileInput } from '../helpers';

function FileUpload({ onFileUpload, isLoading }: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = createFileChangeHandler(onFileUpload);
  const handleButtonClick = () => triggerFileInput(inputRef);

  return (
    <div className="p-8 bg-white rounded border-2 border-dashed border-gray-300 text-center">
      <input
        ref={inputRef}
        type="file"
        accept=".csv"
        onChange={handleFileChange}
        className="hidden"
        disabled={isLoading}
      />

      <Button
        onClick={handleButtonClick}
        disabled={isLoading}
        isLoading={isLoading}
      >
        {isLoading ? 'Processing...' : 'Choose CSV File'}
      </Button>
    </div>
  );
}

export default FileUpload;
