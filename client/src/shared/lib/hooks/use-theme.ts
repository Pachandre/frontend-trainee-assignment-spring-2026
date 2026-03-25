import { useEffect, useState } from "react";

export type Theme = 'light' | 'dark';

function getInitialTheme(): Theme {
  const stored = localStorage.getItem("theme");
  if (stored === "dark" || stored === "light") return stored;

  if (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    return "dark";
  }
  return "light";
}

export default function useTheme() {
  const [t, setT] = useState<Theme>(getInitialTheme());

  const setTheme = (val: Theme) => {
    localStorage.setItem("theme", val);
    setT(val);
    window.dispatchEvent(
      new StorageEvent("storage", {
        key: "theme",
        newValue: val,
      }),
    );
  };

  useEffect(() => {
    const listener = (e: StorageEvent) => {
      if (e.key !== "theme") return;
      const value =
        e.newValue === "dark" || e.newValue === "light"
          ? e.newValue
          : getInitialTheme();
      setT(value);
    };
    window.addEventListener("storage", listener);

    return () => {
      window.removeEventListener("storage", listener);
    };
  }, [t, setT]);

  return {
    theme: t,
    setTheme,
    toggleTheme: () => setTheme(t === "dark" ? "light" : "dark"),
  };
}
