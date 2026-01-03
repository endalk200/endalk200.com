"use client";

import type { ReactNode } from "react";
import { NextProvider } from "fumadocs-core/framework/next";

export function FumadocsProvider({ children }: { children: ReactNode }) {
  return <NextProvider>{children}</NextProvider>;
}

