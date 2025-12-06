import { useTheme } from '../../contexts/ThemeContext'
import { Button } from '../ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu'

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()

  const themes = [
    { value: 'light', label: 'Light', icon: '☀️' },
    { value: 'dark', label: 'Dark', icon: '🌙' },
    { value: 'cool-tone', label: 'Cool Tone', icon: '❄️' },
    { value: 'warm-tone', label: 'Warm Tone', icon: '🔥' },
    { value: 'minimal-dark', label: 'Minimal Dark', icon: '⬛' },
  ] as const

  const currentTheme = themes.find((t) => t.value === theme)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="gap-2">
          <span>{currentTheme?.icon}</span>
          <span>{currentTheme?.label}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        {themes.map((t) => (
          <DropdownMenuItem
            key={t.value}
            onClick={() => setTheme(t.value)}
            className="gap-2 cursor-pointer"
          >
            <span>{t.icon}</span>
            <span>{t.label}</span>
            {theme === t.value && <span className="ml-auto">✓</span>}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
