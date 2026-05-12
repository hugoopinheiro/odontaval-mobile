import React from "react";
import Svg, { Path } from "react-native-svg";

interface Props {
  size?: number;
  color?: string;
}

export function ToothIcon({ size = 24, color = "white" }: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2C9.5 2 7.5 3.5 6 3.5C4.5 3.5 3 2.5 3 2.5C3 2.5 2 4 2 6.5C2 9 3.5 10.5 3.5 12C3.5 15 4 22 6.5 22C8 22 8.5 19 9.5 17C10 16 10.8 15.5 12 15.5C13.2 15.5 14 16 14.5 17C15.5 19 16 22 17.5 22C20 22 20.5 15 20.5 12C20.5 10.5 22 9 22 6.5C22 4 21 2.5 21 2.5C21 2.5 19.5 3.5 18 3.5C16.5 3.5 14.5 2 12 2Z"
        fill={color}
      />
    </Svg>
  );
}