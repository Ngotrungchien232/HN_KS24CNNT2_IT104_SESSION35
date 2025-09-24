import React from "react";
import { Select } from "antd";
import { useAppDispatch, useAppSelector } from "../hooks/ReduxHooks";
import { setLanguage } from "../slices/languageSlice";

function LanguageSwitcher() {
  const dispatch = useAppDispatch();
  const currentLang = useAppSelector((state) => state.language.current);

  const handleChange = (value: string) => {
    dispatch(setLanguage(value as "en" | "vi"));
  };

  return (
    <Select
      value={currentLang}
      onChange={handleChange}
      style={{ width: 150 }}
      options={[
        { value: "vi", label: "Vietnamese" },
        { value: "en", label: "English" },
      ]}
    />
  );
}

export default LanguageSwitcher;
