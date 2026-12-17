import {
  createContext,
  useState,
  type SetStateAction,
  type ReactNode,
} from "react";

type ToastContextType = {
  toastMessage: string;
  setToastMessage: React.Dispatch<SetStateAction<string>>;
};

type ToastProviderProps = {
  children: ReactNode;
};
export const ToastContext = createContext<ToastContextType | null>(null);

export function ToastProvider({ children }: ToastProviderProps) {
  const [toastMessage, setToastMessage] = useState("");

  return (
    <ToastContext.Provider value={{ toastMessage, setToastMessage }}>
      {children}
    </ToastContext.Provider>
  );
}
