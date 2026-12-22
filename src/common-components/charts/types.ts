import type { ReactNode } from "react";

export interface BarChartData {
  [key: string]: string | number | [number, number];
}

export interface BarChartProps {
  title?: string;
  subtitle?: string;
  data: BarChartData[];
  xAxisKey: string;
  barKeys: string[];
  height?: number;
  colors?: string[];
  horizontal?: boolean;
  showLegend?: boolean;
  showGrid?: boolean;
  showTooltip?: boolean;
  showYAxis?: boolean;
  valueLabel?: (value: number) => string;
  gridColor?: string;
  barRadius?: number;
  barSize?: number;
  barGap?: number;
  yDomain?: [number, number];
  axisTick?: { fontSize?: number; fill?: string };
  barColors?: string[];
  labelKey?: string;
  showValues?: boolean;
  valueSuffix?: string;
  showYAxisTicks?: boolean;
  showVerticalGrid?: boolean;
}

export interface LineChartData {
  [key: string]: string | number | null;
}

export interface LineChartProps {
  title?: string;
  subtitle?: string;
  data: LineChartData[];
  xAxisKey: string;
  lineKeys: string[];
  height?: number;
  colors?: string[];
  showLegend?: boolean;
  showGrid?: boolean;
  showTooltip?: boolean;
  showDots?: boolean;
  curveType?: "monotone" | "linear" | "step";
}

export interface PieChartData {
  name: string;
  value: number;
  color?: string;
}

export interface PieChartProps {
  title?: string;
  subtitle?: string;
  data: PieChartData[];
  height?: number;
  innerRadius?: number;
  outerRadius?: number;
  showLegend?: boolean;
  showTooltip?: boolean;
  showLabels?: boolean;
  bare?: boolean;
  paddingAngle?: number;
  startAngle?: number;
  endAngle?: number;
  centerLabel?: ReactNode;
}

export interface AreaChartData {
  [key: string]: string | number | null;
}

export interface AreaChartProps {
  title?: string;
  subtitle?: string;
  data: AreaChartData[];
  xAxisKey: string;
  areaKeys: string[];
  height?: number;
  colors?: string[];
  showLegend?: boolean;
  showGrid?: boolean;
  showTooltip?: boolean;
  stacked?: boolean;
  showYAxis?: boolean;
  valueLabel?: (value: number) => string;
  gridColor?: string;
  yDomain?: [number, number];
  showDots?: boolean;
  fillOpacity?: number;
  straight?: boolean;
  sidePadding?: number;
  axisTick?: { fontSize?: number; fill?: string };
  showValues?: boolean;
  showVerticalGrid?: boolean;
}

export interface StackedBarChartData {
  [key: string]: string | number | null;
}

export interface StackedBarChartProps {
  title?: string;
  subtitle?: string;
  data: StackedBarChartData[];
  xAxisKey: string;
  barKeys: string[];
  height?: number;
  colors?: string[];
  horizontal?: boolean;
  showLegend?: boolean;
  showGrid?: boolean;
  showTooltip?: boolean;
  showTotal?: boolean;
  showYAxis?: boolean;
  yDomain?: [number, number];
  gridColor?: string;
  solidGrid?: boolean;
  barSize?: number;
  axisTick?: { fill: string; fontSize: number };
  barNames?: string[];
  roundTop?: boolean;
  compactLegend?: boolean;
}

export interface FunnelChartData {
  name: string;
  value: number;
  color?: string;
}

export interface FunnelChartProps {
  title?: string;
  subtitle?: string;
  data: FunnelChartData[];
  height?: number;
  colors?: string[];
  showTooltip?: boolean;
  showLabels?: boolean;
}

export interface RadarChartProps {
  data: { [key: string]: string | number }[];
  axisKey: string;
  radarKeys: string[];
  height?: number;
  colors?: string[];
  domain?: [number, number];
  fillOpacity?: number;
  showLegend?: boolean;
}
