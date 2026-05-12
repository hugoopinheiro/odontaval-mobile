import React from "react";
import { View, Text } from "react-native";
import Svg, { Polygon, Circle, Line, Text as SvgText } from "react-native-svg";

interface RadarDataPoint {
  label: string;
  value: number; // 0–10
}

interface Props {
  data: RadarDataPoint[];
  size?: number;
  color?: string;
}

export function RadarChart({ data, size = 220, color = "#7C3AED" }: Props) {
  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.33;
  const levels = 4;
  const total = data.length;

  function polarToCartesian(angle: number, r: number) {
    const rad = (angle - 90) * (Math.PI / 180);
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad),
    };
  }

  // Grid polygons
  const gridPolygons = Array.from({ length: levels }, (_, i) => {
    const r = (radius / levels) * (i + 1);
    const points = data
      .map((_, idx) => {
        const angle = (360 / total) * idx;
        const p = polarToCartesian(angle, r);
        return `${p.x},${p.y}`;
      })
      .join(" ");
    return points;
  });

  // Data polygon
  const dataPoints = data.map((d, idx) => {
    const angle = (360 / total) * idx;
    const r = (d.value / 10) * radius;
    return polarToCartesian(angle, r);
  });
  const dataPolygon = dataPoints.map((p) => `${p.x},${p.y}`).join(" ");

  // Axis lines & labels
  const axes = data.map((d, idx) => {
    const angle = (360 / total) * idx;
    const end = polarToCartesian(angle, radius);
    const labelPos = polarToCartesian(angle, radius + 22);
    return { end, labelPos, label: d.label, value: d.value };
  });

  return (
    <View style={{ alignItems: "center" }}>
      <Svg width={size} height={size}>
        {/* Grid rings */}
        {gridPolygons.map((pts, i) => (
          <Polygon
            key={`grid-${i}`}
            points={pts}
            fill={i === levels - 1 ? "rgba(124,58,237,0.04)" : "none"}
            stroke="rgba(124,58,237,0.15)"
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
            stroke="rgba(124,58,237,0.2)"
            strokeWidth={1}
          />
        ))}

        {/* Data polygon filled */}
        <Polygon
          points={dataPolygon}
          fill="rgba(124,58,237,0.25)"
          stroke="#7C3AED"
          strokeWidth={2}
        />

        {/* Data dots */}
        {dataPoints.map((p, i) => (
          <Circle
            key={`dot-${i}`}
            cx={p.x}
            cy={p.y}
            r={4}
            fill="white"
            stroke="#7C3AED"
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
            fontSize={9}
            fill="#6B7280"
            fontWeight="500"
          >
            {a.label}
          </SvgText>
        ))}

        {/* Value labels on dots */}
        {dataPoints.map((p, i) => (
          <SvgText
            key={`val-${i}`}
            x={p.x}
            y={p.y - 8}
            textAnchor="middle"
            fontSize={8}
            fill="#7C3AED"
            fontWeight="700"
          >
            {data[i].value.toFixed(1)}
          </SvgText>
        ))}
      </Svg>
    </View>
  );
}
