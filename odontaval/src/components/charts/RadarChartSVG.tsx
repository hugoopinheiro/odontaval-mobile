import React from "react";
import Svg, {
  Polygon,
  Circle,
  Line,
  Text as SvgText,
} from "react-native-svg";

export interface RadarDataPoint {
  label: string;
  value: number; // 0–10
}

interface Props {
  data: RadarDataPoint[];
  size?: number;
  color?: string;
  levels?: number;
}

export function RadarChartSVG({
  data,
  size = 220,
  color = "#7C3AED",
  levels = 4,
}: Props) {
  if (!data.length) return null;

  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.32;
  const total = data.length;

  function polar(angle: number, r: number) {
    const rad = (angle - 90) * (Math.PI / 180);
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  }

  const gridPolygons = Array.from({ length: levels }, (_, i) => {
    const r = (radius / levels) * (i + 1);
    return data
      .map((_, idx) => {
        const p = polar((360 / total) * idx, r);
        return `${p.x},${p.y}`;
      })
      .join(" ");
  });

  const dataPoints = data.map((d, idx) => {
    const r = Math.min(10, Math.max(0, d.value) / 10) * radius;
    return polar((360 / total) * idx, r);
  });

  const dataPolygon = dataPoints.map((p) => `${p.x},${p.y}`).join(" ");

  const axes = data.map((d, idx) => {
    const angle = (360 / total) * idx;
    return {
      end: polar(angle, radius),
      labelPos: polar(angle, radius + 24),
      label: d.label,
      value: d.value,
      dot: dataPoints[idx],
    };
  });

  return (
    <Svg width={size} height={size}>
      {/* Grid rings */}
      {gridPolygons.map((pts, i) => (
        <Polygon
          key={`grid-${i}`}
          points={pts}
          fill={i === levels - 1 ? "rgba(124,58,237,0.03)" : "none"}
          stroke="rgba(124,58,237,0.12)"
          strokeWidth={1}
        />
      ))}

      {/* Axis lines */}
      {axes.map((a, i) => (
        <Line
          key={`axis-${i}`}
          x1={cx}
          y1={cy}
          x2={a.end.x}
          y2={a.end.y}
          stroke="rgba(124,58,237,0.18)"
          strokeWidth={1}
        />
      ))}

      {/* Data polygon */}
      <Polygon
        points={dataPolygon}
        fill={`${color}33`}
        stroke={color}
        strokeWidth={2}
      />

      {/* Dots */}
      {dataPoints.map((p, i) => (
        <Circle
          key={`dot-${i}`}
          cx={p.x}
          cy={p.y}
          r={4}
          fill="white"
          stroke={color}
          strokeWidth={2}
        />
      ))}

      {/* Labels */}
      {axes.map((a, i) => (
        <SvgText
          key={`label-${i}`}
          x={a.labelPos.x}
          y={a.labelPos.y}
          textAnchor="middle"
          alignmentBaseline="middle"
          fontSize={8.5}
          fill="#6B7280"
          fontWeight="500"
        >
          {a.label}
        </SvgText>
      ))}

      {/* Value labels above dots */}
      {axes.map((a, i) => (
        <SvgText
          key={`val-${i}`}
          x={a.dot.x}
          y={a.dot.y - 9}
          textAnchor="middle"
          fontSize={8}
          fill={color}
          fontWeight="700"
        >
          {data[i].value.toFixed(1)}
        </SvgText>
      ))}
    </Svg>
  );
}
