import { CSSProperties, ReactNode } from "react";

interface CardProps {
  children: ReactNode | ReactNode[];
  style?: CSSProperties;
}

function Card({ children, ...style }: CardProps) {
  return (
    <div id="card" {...style}>
      {children}
    </div>
  );
}

export default Card;
