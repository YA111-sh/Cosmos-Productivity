import { Sun, Moon } from "@phosphor-icons/react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { setTheme, type ThemeId } from "../themeSlice";
import "./ThemeSwitcher.css";

/**
 * ThemeSwitcher – renders Light / Dark toggle buttons.
 * Active theme is highlighted with the accent colour.
 */
export default function ThemeSwitcher() {
  const dispatch = useAppDispatch();
  const currentTheme = useAppSelector((s) => s.theme.current);

  const themes: { id: ThemeId; label: string; Icon: typeof Sun }[] = [
    { id: "light", label: "Light", Icon: Sun },
    { id: "dark", label: "Dark", Icon: Moon },
  ];

  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium uppercase tracking-widest text-text-secondary select-none">
        Theme
      </span>
      <div className="flex items-center gap-2">
        {themes.map(({ id, label, Icon }) => {
          const isActive = id === currentTheme;
          return (
            <button
              key={id}
              aria-label={`Switch to ${label} theme`}
              aria-pressed={isActive}
              onClick={() => dispatch(setTheme(id))}
              className={[
                "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium",
                "transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                isActive
                  ? "bg-accent text-white"
                  : "text-text-secondary hover:text-text-primary hover:bg-bg-secondary",
              ].join(" ")}
            >
              <Icon size={13} />
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
