import React from "react";
import { useAppDispatch, useAppSelector } from "../hooks/ReduxHooks";
import { toggleMode } from "../slices/viewModeSlice";

function ViewModeSwitcher() {
  const dispatch = useAppDispatch();
  const mode = useAppSelector((state) => state.viewMode.mode);

  const items = [1, 2, 3, 4];

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <button onClick={() => dispatch(toggleMode())}>
        {mode === "list" ? "List mode" : "Grid mode"}
      </button>

      <div
        style={{
          marginTop: "20px",
          display: "flex",
          flexDirection: mode === "list" ? "column" : "row",
          gap: "10px",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {items.map((item) => (
          <div
            key={item}
            style={{
              background: "tomato",
              color: "white",
              padding: "20px",
              minWidth: mode === "list" ? "200px" : "60px",
              textAlign: "center",
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ViewModeSwitcher;
