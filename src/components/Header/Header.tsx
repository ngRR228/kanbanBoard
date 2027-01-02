import { NavLink } from "react-router";
import styles from "./Header.module.css";
import { useContext } from "react";
import { ThemeContext } from "../Shared/Context/ThemeContext/ThemeContext";

export default function Header() {
  const savedBoardId = localStorage.getItem("boardId");
  savedBoardId ? JSON.parse(savedBoardId) : savedBoardId;

  const theme = useContext(ThemeContext);
  if (!theme) return null;
  const { currentTheme, setCurrentTheme } = theme;

  return (
    <>
      <header className={styles.headerLinks}>
        <NavLink to={"/"}>home</NavLink>
        <NavLink to={"/boards"}>my boards</NavLink>
        <NavLink
          to={`/boards/${Number(savedBoardId) ? Number(savedBoardId) : 1}`}
        >
          board
        </NavLink>
        <button
          onClick={() =>
            currentTheme === "light"
              ? setCurrentTheme("dark")
              : setCurrentTheme("light")
          }
        >
          change theme
        </button>
      </header>
    </>
  );
}
