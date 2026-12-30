import type { HTMLAttributes } from "react";

export default function Wordmark({ className = "", ...props }: HTMLAttributes<HTMLSpanElement>) {
  return <span className={`wordmark ${className}`} {...props}>TheOrbit</span>;
}
