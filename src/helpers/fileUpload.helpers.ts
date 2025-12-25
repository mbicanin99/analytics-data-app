import { parseCSV } from '../utils/csvParser';
import { CSVData } from '../types';

export async function handleCSVUpload(
  file: File,
  onSuccess: (data: CSVData) => void,
  onError: (error: Error) => void
): Promise<void> {
  try {
    const content = await file.text();
    const csvData = await parseCSV(content);
    onSuccess(csvData);
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Unknown error occurred';
    onError(new Error(`Error parsing CSV: ${errorMessage}`));
  }
}