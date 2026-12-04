"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { ComputerIcon, Sun03Icon, Moon02Icon } from "@hugeicons/core-free-icons";
import { useTheme, type ThemePreference } from "../lib/theme";

const options = [
  { value: "light", label: "Light mode", icon: Sun03Icon },
  { value: "dark", label: "Dark mode", icon: Moon02Icon },
  { value: "system", label: "Use system theme", icon: ComputerIcon },
] as const;

export default function ThemeSwitcher() {
  const { preference, setPreference } = useTheme();
  return (
    <div role="group" aria-label="Color theme" className="flex shrink-0 items-center gap-0.5 rounded-full border border-line bg-inset p-1 shadow-[inset_0_1px_3px_rgba(0,0,0,0.06)]">
      {options.map(({ value, label, icon }) => (
        <button
          key={value}
          type="button"
          aria-label={label}
          aria-pressed={preference === value}
          title={label}
          onClick={() => setPreference(value as ThemePreference)}
          className={`flex h-8 w-8 items-center justify-center rounded-full transition-all duration-200 motion-reduce:transition-none ${preference === value ? "bg-surface text-[#c15f00] shadow-[0_1px_5px_rgba(0,0,0,0.16)]" : "text-muted hover:bg-surface/60 hover:text-foreground"}`}
        >
          <HugeiconsIcon icon={icon} size={17} aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
