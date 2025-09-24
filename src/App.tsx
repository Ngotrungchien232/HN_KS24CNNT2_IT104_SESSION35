// import Counter from "../src/components/Counter";

// import SidebarMenu from "./components/SidebarMenu";

// import ViewModeSwitcher from "./components/ViewModeSwitcher";

// import ThemeSwitcher from "./components/ThemeSwitcher";

// import RandomNumber from "./components/RandomNumber";

import React from "react";
import { useAppSelector } from "./hooks/ReduxHooks";
// import LanguageSwitcher from "./components/LanguageSwitcher";
import translations from "./slices/translations";
import UserList from "./components/UserList";

const App = () => {
  const currentLang = useAppSelector((state) => {
    console.log(state); // kiểm tra có "language" chưa
    return state.language.current;
  });

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>{translations[currentLang].title}</h1>
      {/* <Counter /> */}
      {/* <RandomNumber/> */}
      {/* <ThemeSwitcher /> */}
      {/* <ViewModeSwitcher /> */}
      {/* <SidebarMenu />  */}
      {/* <LanguageSwitcher /> */}
      <UserList />
    </div>
  );
};

export default App;
