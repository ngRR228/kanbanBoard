import { useContext, useEffect, useState } from "react";
import { ToastContext } from "../Shared/Context/ToastContext/ToastContext";

export default function ToastComponent() {
  const toastContext = useContext(ToastContext);
  if (!toastContext) return null;
  const { toastMessage } = toastContext;
  const [isVisible, setIsVisible] = useState(true);
  // fake backend  toast message , 10k cards btn , esc close modal ,  card hot key

  useEffect(() => {
    setIsVisible(true);

    setTimeout(() => {
      setIsVisible(false);
    }, 2000);
  }, [toastMessage]);

  console.log(isVisible);

  return <>{isVisible && <div>test{toastMessage}</div>}</>;
}
