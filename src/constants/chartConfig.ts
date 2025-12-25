import { ChartSeries, TimeResolution } from '../types';
import { formatCentralTime } from '../utils/timezone';

export const PERCENTILE_COLORS = [
  '#007aff',
  '#34c759',
  '#ff9500',
  '#ff3b30',
  '#5856d6',
  '#00c7be',
  '#ff2d55',
  '#5ac8fa',
  '#ffcc00',
];

export const CHART_STYLES = {
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1d1d1f',
    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
  },
  tooltip: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderColor: '#e8e8ed',
    borderWidth: 1,
    padding: 12,
    textColor: '#1d1d1f',
    fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif',
  },
  axisPointer: {
    color: '#86868b',
    type: 'dashed' as const,
  },
  line: {
    width: 3,
    symbolSize: 6,
    emphasisWidth: 4,
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '15%',
    top: 80,
  },
  legend: {
    top: 35,
  },
  yAxis: {
    name: 'Value',
    nameGap: 50,
  },
};

export const createChartOptions = (
  series: ChartSeries[],
  resolution: TimeResolution,
  title: string = 'Load Percentiles Over Time'
) => ({
  title: {
    text: title,
    left: 'center',
    textStyle: CHART_STYLES.title,
  },
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'cross',
      lineStyle: {
        color: CHART_STYLES.axisPointer.color,
        type: CHART_STYLES.axisPointer.type,
      },
    },
    backgroundColor: CHART_STYLES.tooltip.backgroundColor,
    borderColor: CHART_STYLES.tooltip.borderColor,
    borderWidth: CHART_STYLES.tooltip.borderWidth,
    padding: CHART_STYLES.tooltip.padding,
    textStyle: {
      color: CHART_STYLES.tooltip.textColor,
      fontFamily: CHART_STYLES.tooltip.fontFamily,
    },
    formatter: (params: any) => {
      if (!params || params.length === 0) return '';

      const date = new Date(params[0].value[0]);
      const timeStr = formatCentralTime(date, resolution === 'hourly');

      let tooltip = `<div style="font-weight: 600; margin-bottom: 8px;">${timeStr} (Central)</div>`;
      params.forEach((param: any) => {
        tooltip += `<div style="margin: 4px 0;">${param.marker} ${param.seriesName}: <strong>${param.value[1].toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong></div>`;
      });

      return tooltip;
    },
  },
  legend: {
    data: series.map((s) => `P${s.percentile}`),
    top: CHART_STYLES.legend.top,
    left: 'center',
  },
  grid: {
    left: CHART_STYLES.grid.left,
    right: CHART_STYLES.grid.right,
    bottom: CHART_STYLES.grid.bottom,
    top: CHART_STYLES.grid.top,
    containLabel: true,
  },
  xAxis: {
    type: 'time',
    boundaryGap: false,
    axisLabel: {
      formatter: (value: number) => {
        const date = new Date(value);
        return formatCentralTime(date, resolution === 'hourly');
      },
      rotate: 45,
      hideOverlap: true,
    },
  },
  yAxis: {
    type: 'value',
    name: CHART_STYLES.yAxis.name,
    nameLocation: 'middle',
    nameGap: CHART_STYLES.yAxis.nameGap,
  },
  series: series.map((s, index) => ({
    name: `P${s.percentile}`,
    type: 'line',
    smooth: true,
    smoothMonotone: 'x',
    symbol: 'circle',
    symbolSize: CHART_STYLES.line.symbolSize,
    lineStyle: {
      width: CHART_STYLES.line.width,
    },
    itemStyle: {
      color: PERCENTILE_COLORS[index % PERCENTILE_COLORS.length],
    },
    emphasis: {
      focus: 'series',
      lineStyle: {
        width: CHART_STYLES.line.emphasisWidth,
      },
    },
    data: s.data.map((d) => [d.timestamp.getTime(), d.value]),
  })),
  dataZoom: [
    {
      type: 'inside',
      start: 0,
      end: 100,
    },
    {
      start: 0,
      end: 100,
    },
  ],
});