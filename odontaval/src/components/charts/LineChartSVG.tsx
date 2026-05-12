import React from "react";
import { View, Text } from "react-native";
import Svg, {
  Path,
  Circle,
  Line,
  Text as SvgText,
  Defs,
  LinearGradient,
  Stop,
  Rect,
} from "react-native-svg";

interface DataPoint {
  label: string;
  value: number;
}

interface Dataset {
  data: DataPoint[];
  color: string;
  label?: string;
}

interface Props {
  datasets: Dataset[];
  width: number;
  height?: number;
  showDots?: boolean;
  showLabels?: boolean;
  showGrid?: boolean;
  paddingLeft?: number;
  paddingRight?: number;
  paddingTop?: number;
  paddingBottom?: number;
}

export function LineChartSVG({
  datasets,
  width,
  height = 200,
  showDots = true,
  showLabels = true,
  showGrid = true,
  paddingLeft = 36,
  paddingRight = 16,
  paddingTop = 24,
  paddingBottom = 32,
}: Props) {
  if (!datasets.length || !datasets[0].data.length) return null;

  const chartW = width - paddingLeft - paddingRight;
  const chartH = height - paddingTop - paddingBottom;

  // Global min/max across all datasets
  const allValues = datasets.flatMap((d) => d.data.map((p) => p.value));
  const rawMin = Math.min(...allValues);
  const rawMax = Math.max(...allValues);
  const padding = (rawMax - rawMin) * 0.15 || 1;
  const minVal = Math.max(0, rawMin - padding);
  const maxVal = rawMax + padding;

  const labels = datasets[0].data.map((p) => p.label);
  const n = labels.length;

  function xPos(i: number) {
    return paddingLeft + (n === 1 ? chartW / 2 : (chartW / (n - 1)) * i);
  }

  function yPos(v: number) {
    return paddingTop + chartH - ((v - minVal) / (maxVal - minVal)) * chartH;
  }

  // Build smooth bezier path
  function buildPath(points: { x: number; y: number }[]) {
    if (points.length === 0) return "";
    if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const cp1x = points[i].x + (points[i + 1].x - points[i].x) / 3;
      const cp1y = points[i].y;
      const cp2x = points[i + 1].x - (points[i + 1].x - points[i].x) / 3;
      const cp2y = points[i + 1].y;
      d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${points[i + 1].x} ${points[i + 1].y}`;
    }
    return d;
  }

  // Y-axis grid lines
  const gridCount = 4;
  const gridLines = Array.from({ length: gridCount + 1 }, (_, i) => {
    const v = minVal + ((maxVal - minVal) / gridCount) * i;
    return { y: yPos(v), label: v.toFixed(1) };
  });

  return (
    <Svg width={width} height={height}>
      <Defs>
        {datasets.map((ds, di) => (
          <LinearGradient
            key={`grad-${di}`}
            id={`grad-${di}`}
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <Stop offset="0" stopColor={ds.color} stopOpacity={0.15} />
            <Stop offset="1" stopColor={ds.color} stopOpacity={0} />
          </LinearGradient>
        ))}
      </Defs>

      {/* Grid lines */}
      {showGrid &&
        gridLines.map((g, i) => (
          <React.Fragment key={i}>
            <Line
              x1={paddingLeft}
              y1={g.y}
              x2={width - paddingRight}
              y2={g.y}
              stroke="#F3F4F6"
              strokeWidth={1}
            />
            <SvgText
              x={paddingLeft - 4}
              y={g.y + 4}
              textAnchor="end"
              fontSize={9}
              fill="#9CA3AF"
            >
              {g.label}
            </SvgText>
          </React.Fragment>
        ))}

      {/* X-axis labels */}
      {labels.map((label, i) => (
        <SvgText
          key={`xlabel-${i}`}
          x={xPos(i)}
          y={height - 4}
          textAnchor="middle"
          fontSize={10}
          fill="#9CA3AF"
        >
          {label}
        </SvgText>
      ))}

      {/* Datasets */}
      {datasets.map((ds, di) => {
        const pts = ds.data.map((p, i) => ({ x: xPos(i), y: yPos(p.value) }));
        const pathD = buildPath(pts);

        // Area fill path
        const areaD =
          pathD +
          ` L ${pts[pts.length - 1].x} ${paddingTop + chartH}` +
          ` L ${pts[0].x} ${paddingTop + chartH} Z`;

        return (
          <React.Fragment key={`ds-${di}`}>
            {/* Area */}
            <Path d={areaD} fill={`url(#grad-${di})`} />
            {/* Line */}
            <Path
              d={pathD}
              stroke={ds.color}
              strokeWidth={2.5}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Dots + value labels */}
            {showDots &&
              pts.map((p, i) => (
                <React.Fragment key={`dot-${di}-${i}`}>
                  <Circle cx={p.x} cy={p.y} r={4} fill="white" stroke={ds.color} strokeWidth={2} />
                  {showLabels && (
                    <SvgText
                      x={p.x}
                      y={p.y - 10}
                      textAnchor="middle"
                      fontSize={9}
                      fill={ds.color}
                      fontWeight="700"
                    >
                      {ds.data[i].value.toFixed(1)}
                    </SvgText>
                  )}
                </React.Fragment>
              ))}
          </React.Fragment>
        );
      })}
    </Svg>
  );
}
