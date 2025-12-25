import ReactECharts from 'echarts-for-react';
import { ChartProps } from '../types';
import { createChartOptions } from '../constants';

function Chart({ series, resolution, title }: ChartProps) {
  const option = createChartOptions(series, resolution, title);

  return (
    <div className="w-full bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="p-4 overflow-x-auto">
        <div className="min-w-[600px]">
          <ReactECharts
            option={option}
            style={{ height: '500px', width: '100%' }}
            notMerge={true}
            lazyUpdate={true}
          />
        </div>
      </div>
    </div>
  );
}

export default Chart;
