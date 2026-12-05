import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="pressable relative inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E5E5] bg-[#F7F7F7] text-[#171717] hover:border-[#3B82F6]/60 hover:text-[#3B82F6] dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5] dark:hover:border-[#60A5FA]/60 dark:hover:text-[#60A5FA]"
    >
      <span
        className={`absolute inset-0 flex items-center justify-center transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          isDark ? 'scale-100 opacity-100' : 'scale-90 opacity-0 pointer-events-none'
        }`}
        aria-hidden={!isDark}
      >
        <Moon className="h-4 w-4" />
      </span>
      <span
        className={`absolute inset-0 flex items-center justify-center transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          !isDark ? 'scale-100 opacity-100' : 'scale-90 opacity-0 pointer-events-none'
        }`}
        aria-hidden={isDark}
      >
        <Sun className="h-4 w-4" />
      </span>
    </button>
  );
}
