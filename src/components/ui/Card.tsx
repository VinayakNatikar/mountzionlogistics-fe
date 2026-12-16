import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
}

export default function Card({ children }: CardProps) {
  return <div className="rounded-xl border p-6 shadow">{children}</div>;
}
