"use client";
import { Typography } from "@components/Typography";
import type { ReactNode } from "react";

export type IProps = {
  title: string;
  children?: ReactNode;
};

export const SectionHeader = ({ title, children }: IProps) => (
  <header className="mb-4 flex min-h-9 items-center justify-between gap-3 border-b border-border pb-3">
    <Typography medium>{title}</Typography>
    {children}
  </header>
);

export default SectionHeader;
