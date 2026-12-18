"use client"

import * as React from "react"
import type { ThemeProvider as ThemesProvider } from "next-themes"

export function ThemeProvider({
  children,
}: React.ComponentProps<typeof ThemesProvider>) {
  return <>{children}</>
}
