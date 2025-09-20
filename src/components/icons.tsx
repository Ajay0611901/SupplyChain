import type { SVGProps } from "react";

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 20"
      width="120"
      height="28"
      {...props}
    >
      <text
        x="0"
        y="15"
        fontFamily="'Inter', sans-serif"
        fontSize="16"
        fontWeight="600"
        fill="currentColor"
      >
        ChainSecure
        <tspan
          fontFamily="'Inter', sans-serif"
          fontSize="16"
          fontWeight="800"
          fill="hsl(var(--primary))"
        >
          AI
        </tspan>
      </text>
    </svg>
  ),
};
