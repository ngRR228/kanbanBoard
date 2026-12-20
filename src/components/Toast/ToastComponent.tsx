import { useContext, useEffect, useState } from "react";
import { ToastContext } from "../Shared/Context/ToastContext/ToastContext";
import styles from "./ToastComponent.module.css";

export default function ToastComponent() {
  const toastContext = useContext(ToastContext);
  if (!toastContext) return null;
  const { toastMessage } = toastContext;
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    setIsVisible(true);

    setTimeout(() => {
      setIsVisible(false);
    }, 2000);
  }, [toastMessage]);

  console.log(isVisible);

  return <>{isVisible && <div className={styles.toast}>{toastMessage}</div>}</>;
}
