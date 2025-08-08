import { ReactNode } from "react";

import "./Ruler.css";

import { getFiniteNumber } from "../utils";

interface RulerProps {
  children: ReactNode | ReactNode[];
  isPrint?: boolean;
  totalHeightScale: number;
  totalWidthScale: number;
}

function Ruler({
  children,
  isPrint,
  totalHeightScale = 10,
  totalWidthScale = 10,
}: RulerProps) {
  if (isPrint) {
    return children;
  }

  const totalWidthIndex = Array?.from(
    Array(Math.ceil(getFiniteNumber(totalWidthScale) ?? 0))
  );
  const totalHeightIndex = Array?.from(
    Array(Math.ceil(getFiniteNumber(totalHeightScale) ?? 0))
  );

  return (
    <div className="ruler-container">
      <ul className="ruler-x">
        {totalWidthIndex?.map((_, index) => (
          <li key={index}></li>
        ))}
      </ul>
      <ul className="ruler-y">
        {totalHeightIndex?.map((_, index) => (
          <li key={index}></li>
        ))}
      </ul>
      <div style={{ padding: "10mm" }}>{children}</div>
    </div>
  );
}

export default Ruler;
