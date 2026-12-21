import type { ReactNode } from "react";

export interface BarChartData {
  /** A pair [from, to] draws a bar floating between the two numbers */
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
  /** Optional: set false to hide the numbers on the left side (default true) */
  showYAxis?: boolean;
  /** Optional: write the value on top of each bar, e.g. "$195" */
  valueLabel?: (value: number) => string;
  /** Optional: solid colour for the grid lines (default is dashed) */
  gridColor?: string;
  /** Optional: corner radius of the bars (default 5) */
  barRadius?: number;
  /** Optional: fixed bar width in px (default: automatic) */
  barSize?: number;
  /** Optional: space in px between the bars of one group */
  barGap?: number;
  /** Optional: lowest and highest value of the up-down scale (5 grid lines are drawn) */
  yDomain?: [number, number];
  /** Optional: size and colour of the labels under the chart */
  axisTick?: { fontSize?: number; fill?: string };
  /** Optional: one colour per bar (first series only), instead of one colour per series */
  barColors?: string[];
  /** Optional: name of a field holding the text to write on top of each bar (instead of the value) */
  labelKey?: string;
  /** Optional: write each value on top of its bar, as "$1.2k" (or "1.2 <valueSuffix>") */
  showValues?: boolean;
  valueSuffix?: string;
  /** Optional: set false to hide the labels under the bars */
  showYAxisTicks?: boolean;
  /** Optional: set false to leave out the up-and-down grid lines */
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
  /** Draws only the chart: no card frame, padding or title */
  bare?: boolean;
  /** Gap between the slices in degrees (default 2) */
  paddingAngle?: number;
  startAngle?: number;
  endAngle?: number;
  /** Shown in the middle of a donut */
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
  /** Optional: set false to hide the numbers on the left side (default true) */
  showYAxis?: boolean;
  /** Optional: write the value above each point, e.g. "+58" */
  valueLabel?: (value: number) => string;
  /** Optional: solid colour for the grid lines (default is dashed) */
  gridColor?: string;
  /** Optional: lowest and highest value of the up-down scale (5 grid lines are drawn) */
  yDomain?: [number, number];
  /** Optional: draw a round dot on every point */
  showDots?: boolean;
  /** Optional: how strong the colour under the line is (default 0.2) */
  fillOpacity?: number;
  /** Optional: join the points with straight lines instead of a smooth curve */
  straight?: boolean;
  /** Optional: empty space in px kept at the left and right of the first and last point */
  sidePadding?: number;
  /** Optional: size and colour of the labels under the chart */
  axisTick?: { fontSize?: number; fill?: string };
  /** Optional: write each value above its point */
  showValues?: boolean;
  /** Optional: also draw an up-and-down grid line at every point */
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
  /** Optional look settings (all off by default) */
  showYAxis?: boolean;
  yDomain?: [number, number];
  gridColor?: string;
  /** Plain horizontal grid lines only */
  solidGrid?: boolean;
  barSize?: number;
  axisTick?: { fill: string; fontSize: number };
  /** Legend names when they differ from the data keys */
  barNames?: string[];
  /** Round the top corners of the top segment */
  roundTop?: boolean;
  /** Small square legend with grey text */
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
  /** One row per measure (axis), with a number for each thing compared */
  data: { [key: string]: string | number }[];
  /** Name of the field holding the measure's name */
  axisKey: string;
  /** The things compared: one shape each */
  radarKeys: string[];
  height?: number;
  colors?: string[];
  /** Lowest and highest value of every axis (default 0 to 1) */
  domain?: [number, number];
  fillOpacity?: number;
  showLegend?: boolean;
}
