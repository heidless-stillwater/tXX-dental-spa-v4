
'use client';

import * as React from 'react';
import { Moon, Palette, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Switch } from '@/components/ui/switch';
import { themes } from '@/lib/themes';
import { ScrollArea } from '@/components/ui/scroll-area';

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  
  // This derives the current theme name by removing the "-dark" suffix if it exists.
  const currentThemeName = theme?.replace(/-dark$/, '') || 'Default';

  // This determines if the resolved theme (the one actually active) is a dark theme.
  const isDarkMode = resolvedTheme?.endsWith('-dark');

  const handleThemeChange = (newThemeName: string) => {
    // When a new theme is selected, apply its dark or light version based on the current mode.
    const themeToSet = isDarkMode ? `${newThemeName}-dark` : newThemeName;
    setTheme(themeToSet);
  };
  
  const handleModeToggle = (isDark: boolean) => {
    // When the switch is toggled, append or remove "-dark" from the current base theme name.
    const themeToSet = isDark ? `${currentThemeName}-dark` : currentThemeName;
    setTheme(themeToSet);
  };

  const daisyUIThemes = themes.filter(t => t.category === 'daisyui');
  const primaryThemes = themes.filter(t => t.category === 'primary');

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Palette className="h-[1.2rem] w-[1.2rem]" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="bottom" align="end" className="w-64">
        <div className="flex items-center justify-between px-2 py-1.5">
          <span className="text-sm font-medium">Appearance</span>
          <div className="flex items-center gap-2">
            <Sun className="h-5 w-5" />
            <Switch
              id="theme-switch"
              checked={isDarkMode}
              onCheckedChange={handleModeToggle}
              aria-label="Toggle between light and dark mode"
            />
            <Moon className="h-5 w-5" />
          </div>
        </div>

        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>Theme: {currentThemeName}</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuPortal>
            <DropdownMenuSubContent>
              <DropdownMenuItem onClick={() => handleThemeChange('Default')}>
                <div className="w-4 h-4 rounded-full bg-primary mr-2" />
                Default
              </DropdownMenuItem>
               <DropdownMenuSub>
                <DropdownMenuSubTrigger>Primary</DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                  <DropdownMenuSubContent className="p-0">
                    <ScrollArea className="h-96 w-48 rounded-md">
                      <div className="p-2">
                      {primaryThemes.map((daisyTheme) => {
                        const colors = isDarkMode && daisyTheme.dark ? daisyTheme.dark : daisyTheme.light;
                        return (
                          <DropdownMenuItem
                            key={daisyTheme.name}
                            onClick={() => handleThemeChange(daisyTheme.name)}
                          >
                            <div
                              className="w-4 h-4 rounded-full mr-2"
                              style={{
                                backgroundColor: `hsl(${colors?.['--primary']})`,
                              }}
                            />
                            {daisyTheme.name.split('_').pop()}
                          </DropdownMenuItem>
                        );
                      })}
                      </div>
                    </ScrollArea>
                  </DropdownMenuSubContent>
                </DropdownMenuPortal>
              </DropdownMenuSub>
               <DropdownMenuSub>
                <DropdownMenuSubTrigger>DaisyUI</DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                  <DropdownMenuSubContent className="p-0">
                    <ScrollArea className="h-96 w-48 rounded-md">
                      <div className="p-2">
                      {daisyUIThemes.map((daisyTheme) => {
                        const colors = isDarkMode && daisyTheme.dark ? daisyTheme.dark : daisyTheme.light;
                        return (
                          <DropdownMenuItem
                            key={daisyTheme.name}
                            onClick={() => handleThemeChange(daisyTheme.name)}
                          >
                            <div
                              className="w-4 h-4 rounded-full mr-2"
                              style={{
                                backgroundColor: `hsl(${colors?.['--primary']})`,
                              }}
                            />
                            {daisyTheme.name.charAt(0).toUpperCase() + daisyTheme.name.slice(1)}
                          </DropdownMenuItem>
                        );
                      })}
                      </div>
                    </ScrollArea>
                  </DropdownMenuSubContent>
                </DropdownMenuPortal>
              </DropdownMenuSub>
            </DropdownMenuSubContent>
          </DropdownMenuPortal>
        </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
