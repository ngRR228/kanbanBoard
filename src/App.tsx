import { createBrowserRouter, RouterProvider } from "react-router";
import styles from "./App.module.css";
import { useContext } from "react";
import { ThemeContext } from "./components/Shared/Context/ThemeContext/ThemeContext";
import Layout from "./components/Layout/Layout";
import PageNotFound from "./components/PageNotFound/PageNotFound";
import { lazy } from "react";
import ErrorBoundary from "./components/ErrorBoundary/ErrorBoundary";

const Home = lazy(() => import("./components/Home/Home"));
const Boards = lazy(() => import("./components/Boards/Boards"));
const Board = lazy(() => import("./components/Board/Board"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <PageNotFound />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/boards", element: <Boards /> },
      {
        path: "/boards/:boardId",
        element: (
          <ErrorBoundary>
            <Board />
          </ErrorBoundary>
        ),
        errorElement: <PageNotFound />,
      },
    ],
  },
]);

function App() {
  const theme = useContext(ThemeContext);
  if (!theme) return null;
  const { currentTheme } = theme;

  return (
    <>
      <div className={currentTheme === "light" ? styles.light : styles.dark}>
        <RouterProvider router={router} />
      </div>
    </>
  );
}

export default App;
