import { useContext, useState } from "react";
import { BoardContext } from "../Shared/Context/BoardContext/BoardContext";
import styles from "./BoardComponent.module.css";
import { useNavigate } from "react-router";
import { fakeRequest } from "../../fakeBackend/app";
import { ToastContext } from "../Shared/Context/ToastContext/ToastContext";
import ErrorBoundary from "../ErrorBoundary/ErrorBoundary";

type BoardComponentProps = {
  boardId?: string | number;
};
export function BoardComponent({ boardId }: BoardComponentProps) {
  const navigate = useNavigate();
  if (boardId === undefined) return null;

  let boardContext = useContext(BoardContext);
  if (!boardContext) return null;
  const { dispatch, state } = boardContext;

  const toastContext = useContext(ToastContext);
  if (!toastContext) return null;
  const { setToastMessage } = toastContext;

  const [isEdiditingBoard, setIsEditingBoard] = useState<boolean>(false);
  const [inputBoardsValue, setInputBoardsValue] = useState<string>("");
  // const [isPending, startTransition] = useTransition();

  return (
    <>
      <div className="">
        <ErrorBoundary>
          <h1>{state.boards[Number(boardId)]?.boardTitle}</h1>
          <button
            onClick={async () => {
              (dispatch({ type: "add_board", payload: Number(boardId) }),
                navigate("/boards"));
              try {
                await fakeRequest();
              } catch (e) {
                dispatch({ type: "ROLLBACK" });
                navigate(`/boards/${boardId}`);
                setToastMessage("failed to add the board");
              }
            }}
          >
            create new board
          </button>
          <button
            onClick={async () => {
              dispatch({ type: "delete_board", payload: Number(boardId) });
              navigate("/boards");
              try {
                await fakeRequest();
              } catch (e) {
                dispatch({ type: "ROLLBACK" });
                navigate(`/boards/${boardId}`);
                setToastMessage("failed to delete the board");
              }
            }}
          >
            delete board
          </button>
          <div className={styles.boardCard}>
            {/* <p>{state.boards[boardId]?.boardTitle}</p> */}
            {typeof boardId !== "string" && (
              <>
                <p>{state.boards[boardId]?.boardTitle}</p>
                <p>{state.boards[boardId].boardId}</p>
                <p>{state.boards[boardId].boardTitle}</p>
              </>
            )}
            <button
              onClick={() =>
                isEdiditingBoard
                  ? setIsEditingBoard(false)
                  : setIsEditingBoard(true)
              }
            >
              rename board title
            </button>
            {isEdiditingBoard && (
              <div className="">
                <input
                  type="text"
                  value={inputBoardsValue}
                  placeholder="type..."
                  onChange={(e) => setInputBoardsValue(e.target.value)}
                />
                <button
                  onClick={async () => {
                    (dispatch({
                      type: "rename_board",
                      payload: { boardId, inputBoardsValue },
                    }),
                      setIsEditingBoard(false));
                    try {
                      await fakeRequest();
                    } catch (e) {
                      dispatch({ type: "ROLLBACK" });
                      setToastMessage("failed to rename the board");
                    }
                    setInputBoardsValue("");
                  }}
                >
                  apply new board title
                </button>
              </div>
            )}
            <button
              onClick={async () => {
                //   startTransition(() => {
                dispatch({ type: "add_column", payload: Number(boardId) });
                //    });
                try {
                  await fakeRequest();
                } catch (e) {
                  setToastMessage("failed to add the column");
                  dispatch({ type: "ROLLBACK" });
                }
              }}
            >
              add column
            </button>
          </div>
        </ErrorBoundary>
      </div>
    </>
  );
}
