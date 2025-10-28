import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../../Redux/slices/themeSlice";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggleButton() {
  const theme = useSelector((state) => state.theme.theme);
  const dispatch = useDispatch();

  const iconColor = theme === "yellow" ? "#111" : "#fff";

  const ThemeIcon =
    theme === "yellow" ? (
      <Moon size={20} color={iconColor} />
    ) : (
      <Sun size={20} color={iconColor} />
    );

  return (
    <button
      onClick={() => dispatch(toggleTheme())}
      className="flex items-center gap-2 px-3 py-1 rounded transition"
    >
      {ThemeIcon}
    </button>
  );
}
