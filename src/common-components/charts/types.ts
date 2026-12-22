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

/** A shaded range drawn behind the lines, e.g. a "healthy range" */
export interface LineChartBand {
  from: number;
  to: number;
  /** Default: light green */
  color?: string;
}

/** Size and colour of the numbers along an axis */
export interface LineChartAxisTick {
  fontSize?: number;
  fill?: string;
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
  showDots?: boolean;
  curveType?: "monotone" | "linear" | "step";

  /** Optional: draws only the chart: no card frame, padding, title or subtitle */
  bare?: boolean;
  /** Optional: set false to draw the lines at once, without the grow-in animation (default true) */
  animate?: boolean;
  /** Optional: text read out by screen readers for the whole chart */
  ariaLabel?: string;
  /** Optional: lowest and highest value of the up-down scale */
  yDomain?: [number, number];
  /** Optional: the exact numbers to show on the up-down scale */
  yTicks?: number[];
  /** Optional: how a number on the up-down scale is written, e.g. 75 -> "75.0" */
  yTickFormatter?: (value: number) => string;
  /** Optional: width in px reserved for the numbers on the left side */
  yAxisWidth?: number;
  /** Optional: a shaded range (e.g. the healthy range) drawn behind the lines */
  band?: LineChartBand;
  /**
   * Optional: leave half a step of empty space at the left and right end, so a
   * band spans the whole chart while the first and last point stay inset
   */
  inset?: boolean;
  /** Optional: write each value above its point */
  showValues?: boolean;
  /** Optional: how a value above a point is written (default: the number as is) */
  valueFormatter?: (value: number) => string;
  /** Optional: look of the values above the points */
  valueLabel?: {
    fontSize?: number;
    fontWeight?: number;
    fill?: string;
    offset?: number;
  };
  /** Optional: look of the labels under the chart / on the left side */
  xTick?: LineChartAxisTick;
  yTick?: LineChartAxisTick;
  /** Optional: space in px between the axes and their labels (also removes the tick marks) */
  xTickMargin?: number;
  yTickMargin?: number;
  /** Optional: height in px reserved for the labels under the chart */
  xAxisHeight?: number;
  /** Optional: empty space in px around the drawing area */
  margin?: { top?: number; right?: number; bottom?: number; left?: number };
  /** Optional: thickness of the lines (default 2.5) */
  lineWidth?: number;
  /** Optional: radius of the dots (default 4) */
  dotRadius?: number;
  /** Optional: radius of the last dot of every line, to make the newest point stand out */
  lastDotRadius?: number;
  /** Optional: colour and thickness of a ring drawn around every dot */
  dotRing?: { color: string; width: number };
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
  /** Optional: draws only the chart: no card frame, padding, title or subtitle */
  bare?: boolean;
  /** Optional: empty space in px around the drawing area */
  margin?: { top?: number; right?: number; bottom?: number; left?: number };
  /** Optional: height in px reserved for the labels under the chart */
  xAxisHeight?: number;
  /** Optional: space in px between the chart and the labels under it (also removes the tick marks) */
  xTickMargin?: number;
  /** Optional: thickness of the line (default 2) */
  lineWidth?: number;
  /** Optional: radius of the dots (default 3.5) */
  dotRadius?: number;
  /** Optional: thickness of the white ring around every dot (default 2) */
  dotRingWidth?: number;
  /** Optional: look of the values written by valueLabel */
  valueStyle?: {
    fontSize?: number;
    fontWeight?: number;
    fill?: string;
    offset?: number;
  };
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
