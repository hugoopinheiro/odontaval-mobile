import React from "react";
import Svg, {
  Path,
  Text as SvgText,
  Line,
} from "react-native-svg";

interface BarItem {
  label: string;
  value: number;
  color?: string;
}

interface Props {
  data: BarItem[];
  width: number;
  height?: number;
  barColor?: string;
  paddingLeft?: number;
  paddingRight?: number;
  paddingTop?: number;
  paddingBottom?: number;
  radius?: number;
}

export function BarChartSVG({
  data,
  width,
  height = 200,
  barColor = "#7C3AED",
  paddingLeft = 32,
  paddingRight = 12,
  paddingTop = 28,
  paddingBottom = 36,
  radius = 6,
}: Props) {
  if (!data.length) return null;

  const chartW = width - paddingLeft - paddingRight;
  const chartH = height - paddingTop - paddingBottom;
  const n = data.length;

  const maxVal = Math.max(...data.map((d) => d.value));
  const minVal = 0;
  const range = maxVal - minVal || 1;

  const totalBarWidth = chartW / n;
  const barW = Math.max(12, totalBarWidth * 0.55);
  const gap = totalBarWidth - barW;

  function xCenter(i: number) {
    return paddingLeft + gap / 2 + barW / 2 + i * totalBarWidth;
  }

  function barHeight(v: number) {
    return ((v - minVal) / range) * chartH;
  }

  // Rounded top rectangle path
  function roundedBar(x: number, y: number, w: number, h: number, r: number) {
    const r2 = Math.min(r, h / 2, w / 2);
    return (
      `M ${x} ${y + h}` +
      ` L ${x} ${y + r2}` +
      ` Q ${x} ${y} ${x + r2} ${y}` +
      ` L ${x + w - r2} ${y}` +
      ` Q ${x + w} ${y} ${x + w} ${y + r2}` +
      ` L ${x + w} ${y + h} Z`
    );
  }

  // Grid lines
  const gridCount = 4;
  const gridLines = Array.from({ length: gridCount + 1 }, (_, i) => {
    const v = (maxVal / gridCount) * i;
    const y = paddingTop + chartH - barHeight(v);
    return { y, label: v.toFixed(1) };
  });

  return (
    <Svg width={width} height={height}>
      {/* Grid */}
      {gridLines.map((g, i) => (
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

      {/* Bars */}
      {data.map((item, i) => {
        const bh = barHeight(item.value);
        const bx = xCenter(i) - barW / 2;
        const by = paddingTop + chartH - bh;
        const color = item.color ?? barColor;

        return (
          <React.Fragment key={i}>
            <Path
              d={roundedBar(bx, by, barW, bh, radius)}
              fill={color}
              opacity={0.9}
            />
            {/* Value on top */}
            <SvgText
              x={xCenter(i)}
              y={by - 5}
              textAnchor="middle"
              fontSize={9}
              fill={color}
              fontWeight="700"
            >
              {item.value.toFixed(1)}
            </SvgText>
            {/* X label */}
            <SvgText
              x={xCenter(i)}
              y={height - 4}
              textAnchor="middle"
              fontSize={9}
              fill="#9CA3AF"
            >
              {item.label.length > 7 ? item.label.slice(0, 7) + "…" : item.label}
            </SvgText>
          </React.Fragment>
        );
      })}
    </Svg>
  );
}
