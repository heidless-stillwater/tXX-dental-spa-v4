
'use client';

import * as React from 'react';
import { ThemeProvider as NextThemesProvider } from 'next-themes';
import type { ThemeProviderProps } from 'next-themes/dist/types';
import { themes } from '@/lib/themes';

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  const allThemes = themes.flatMap(t => {
    const baseThemes = [];
    // Ensure both light and dark versions are registered if they exist
    if (t.light) baseThemes.push(t.name);
    if (t.dark) baseThemes.push(`${t.name}-dark`);
    return baseThemes;
  });

  return (
    <NextThemesProvider
      attribute="data-theme"
      defaultTheme="Default"
      enableSystem={false}
      themes={allThemes}
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}

    