import React from "react";

interface DotIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  color?: string;
  radius?: number;
}

export const DotIcon: React.FC<DotIconProps> = ({
  size = 12,
  radius = 6,
  color = "currentColor",
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <circle cx={12} cy={12} r={radius} fill={color} />
  </svg>
);
