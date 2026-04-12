import { darkTheme, lightTheme } from "../constants/colors";
import { useAppStore } from "../store/appstore";

export const useTheme = () => {
    const isDark = useAppStore((state) => state.isDarkTheme);
    const toggleTheme = useAppStore((state) => state.toggleTheme);
    const theme = isDark ? darkTheme : lightTheme;
    return { theme, toggleTheme };
}