import type { SVGProps } from "react";

type Props = SVGProps<SVGSVGElement> & {
  color?: string;
};

export function QuoteIcon({ color = "currentColor", ...props }: Props) {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 30 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <g fill={color}>
        <path fill={color} fillRule="evenodd" d="M21.568 12.115c.76-1.065 2.196-2.21 4.15-3.165.509-.248.28-1.016-.281-.945-4.108.52-6.771 2.319-8.225 4.994a10 10 0 0 0-1.062 3.136c-.119.713-.15 1.248-.15 1.866a5 5 0 1 0 10 0c0-2.761-2.275-5.002-4.888-5.002.138-.378.17-.485.456-.884m-11 0c.76-1.065 2.196-2.21 4.15-3.165.509-.248.28-1.016-.281-.945-4.108.52-6.771 2.319-8.225 4.994a10 10 0 0 0-1.062 3.136c-.119.713-.15 1.248-.15 1.866a5 5 0 1 0 10 0c0-2.761-2.275-5.002-4.888-5.002.138-.378.17-.485.456-.884" opacity={1} />
      </g>
    </svg>
  );
}
