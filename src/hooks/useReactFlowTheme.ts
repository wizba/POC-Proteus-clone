import { useTheme } from '../contexts/ThemeContext'

type ReactFlowColorMode = 'light' | 'dark'

/**
 * Hook to get the appropriate ReactFlow colorMode based on the current shadcn theme
 */
export function useReactFlowTheme(): ReactFlowColorMode {
  const { theme } = useTheme()

  // Only 'light' theme uses light mode, all others use dark mode
  return theme === 'light' ? 'light' : 'dark'
}
