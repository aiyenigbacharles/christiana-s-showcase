import { useEffect } from "react";

export function useTheme() {
  useEffect(() => {
    document.documentElement.classList.remove("light");
    try {
      localStorage.removeItem("theme");
    } catch {}
  }, []);
  return { theme: "dark" as const, toggle: () => {} };
}
