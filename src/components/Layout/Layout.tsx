import { Outlet } from "react-router";
import Header from "../Header/Header";
import styles from "./Layout.module.css";
import ToastComponent from "../Toast/ToastComponent";
import { Suspense } from "react";

export default function Layout() {
  return (
    <div className={styles.divLayout}>
      <Header />
      <ToastComponent />

      <main>
        <Suspense fallback={<div>Page is loading...</div>}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}
