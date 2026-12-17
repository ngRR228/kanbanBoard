import { Outlet } from "react-router";
import Header from "../Header/Header";
import styles from "./Layout.module.css";
import ToastComponent from "../Toast/ToastComponent";

export default function Layout() {
  return (
    <div className={styles.divLayout}>
      <Header />
      <ToastComponent />
      <main>
        <Outlet />
      </main>
    </div>
  );
}
