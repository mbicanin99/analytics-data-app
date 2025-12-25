import { useState } from 'react';
import { AppState } from '../types';
import { processData } from '../utils/aggregation';
import { DEFAULT_PERCENTILES, INFO_ITEMS, HEADER_CONTENT } from '../constants';
import { handleCSVUpload, createPropertyUpdater } from '../helpers';
import {
  Header,
  FileUpload,
  Controls,
  Chart,
  InfoSection,
  EmptyState
} from '../components';

function Home() {
  const [state, setState] = useState<AppState>({
    csvData: null,
    resolution: 'daily',
    aggregation: 'mean',
    selectedPercentiles: DEFAULT_PERCENTILES,
    isLoading: false,
  });

  const handleFileUpload = async (file: File) => {
    setState((prev) => ({ ...prev, isLoading: true }));

    await handleCSVUpload(
      file,
      (csvData) => {
        setState((prev) => ({ ...prev, csvData, isLoading: false }));
      },
      (error) => {
        alert(error.message);
        setState((prev) => ({ ...prev, isLoading: false }));
      }
    );
  };

  const handleResolutionChange = createPropertyUpdater(setState, 'resolution');
  const handleAggregationChange = createPropertyUpdater(setState, 'aggregation');
  const handlePercentilesChange = createPropertyUpdater(setState, 'selectedPercentiles');
  const chartSeries =
    state.csvData && state.selectedPercentiles.length > 0
      ? processData(
          state.csvData,
          state.resolution,
          state.aggregation,
          state.selectedPercentiles
        )
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header title={HEADER_CONTENT.title} description={HEADER_CONTENT.description} />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-8 flex flex-col gap-8">
        <FileUpload onFileUpload={handleFileUpload} isLoading={state.isLoading} />

        {state.csvData && (
          <>
            <Controls
              resolution={state.resolution}
              aggregation={state.aggregation}
              selectedPercentiles={state.selectedPercentiles}
              onResolutionChange={handleResolutionChange}
              onAggregationChange={handleAggregationChange}
              onPercentilesChange={handlePercentilesChange}
            />

            <div>
              {chartSeries && chartSeries.length > 0 ? (
                <Chart series={chartSeries} resolution={state.resolution} />
              ) : (
                <EmptyState message="Select at least one percentile to display chart" />
              )}
            </div>

            <InfoSection items={INFO_ITEMS} data={state.csvData} />
          </>
        )}

        {!state.csvData && !state.isLoading && (
          <div className="p-8 text-center text-gray-500">
            Upload a CSV file to view percentile charts
          </div>
        )}
      </main>
    </div>
  );
}

export default Home;
