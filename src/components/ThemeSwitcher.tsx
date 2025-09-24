import React from "react";
import { useAppDispatch, useAppSelector } from "../hooks/ReduxHooks";
import { toggleTheme } from "../slices/themeSlice";

function ThemeSwitcher() {
  const dispatch = useAppDispatch();
  const mode = useAppSelector((state) => state.theme.mode);

  const handleToggle = () => {
    dispatch(toggleTheme());
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: mode === "light" ? "#fff" : "#333",
        color: mode === "light" ? "#000" : "#fff",
      }}
    >
      <button onClick={handleToggle}>
        {mode === "light" ? "Light" : "Dark"}
      </button>
    </div>
  );
}

export default ThemeSwitcher;
