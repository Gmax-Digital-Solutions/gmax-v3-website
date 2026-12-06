import Link from "next/link";
import type { CSSProperties } from "react";
import { Arrow } from "./Arrow";
import { Roll } from "./Roll";

type Props = {
  href: string;
  children: string;
  variant?: "teal" | "ghost";
  arrow?: boolean;
  className?: string;
  style?: CSSProperties;
};

/** Pill button with magnetic pull + rolling label. */
export function Btn({ href, children, variant = "teal", arrow = false, className = "", style }: Props) {
  return (
    <Link href={href} data-magnetic="" className={`btn btn-${variant} ${className}`} style={style}>
      <Roll>{children}</Roll>
      {arrow && <Arrow />}
    </Link>
  );
}
