import { useContext, useEffect, useState, useTransition } from "react";
import { BoardContext } from "../Shared/Context/BoardContext/BoardContext";
import styles from "./BoardComponent.module.css";
import { useNavigate } from "react-router";
import { fakeRequest } from "../../backend/app";

type BoardComponentProps = {
  boardId?: string | number;
};
export function BoardComponent({ boardId }: BoardComponentProps) {
  if (boardId === undefined) return null;
  const context = useContext(BoardContext);
  if (!context) return null;
  const { dispatch, state } = context;
  const navigate = useNavigate();
  const [isEdiditingBoard, setIsEditingBoard] = useState<boolean>(true);
  const [inputBoardsValue, setInputBoardsValue] = useState<string>("");
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    console.log("state is calling!");
  }, [state]);

  const handleKeyDown = (event: KeyboardEvent) => {
    // mac
    if (event.key.toLowerCase() === "z" && event.metaKey && !event.shiftKey) {
      console.log("undo mac");
      dispatch({ type: "UNDO", payload: Number(boardId) });
    }
    // windows
    if (event.key.toLowerCase() === "z" && event.ctrlKey && !event.shiftKey) {
      console.log("undo windows");
      dispatch({ type: "UNDO", payload: Number(boardId) });
    }
    // mac
    if (event.key.toLowerCase() === "z" && event.metaKey && event.shiftKey) {
      console.log("redo mac");
      dispatch({ type: "REDO", payload: Number(boardId) });
    }
    // windows
    if (event.key.toLowerCase() === "z" && event.ctrlKey && event.shiftKey) {
      console.log("redo windows");
      dispatch({ type: "REDO", payload: Number(boardId) });
    }

    if (event.key.toLowerCase() === "d" && event.ctrlKey) {
      console.log(state.boardIds);
      let nextBoardId =
        state.boardIds.length > 0 ? Math.max(...state.boardIds) + 1 : 1;
      if (boardId !== undefined && typeof boardId !== "string") {
        dispatch({ type: "COPY", payload: { boardId, nextBoardId } });
        navigate(`/boards/${nextBoardId}`);
      }
      console.log(event);
    }
  };

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [state.boardIds]);
  return (
    <>
      <div className="">
        <h1>{state.boards[boardId].boardTitle}</h1>
        <button
          onClick={() => {
            (dispatch({ type: "add_board", payload: Number(boardId) }),
              navigate("/boards"));
          }}
        >
          create new board
        </button>
        <button
          onClick={async () => {
            (dispatch({ type: "delete_board", payload: Number(boardId) }),
              navigate("/boards"));
            try {
              await fakeRequest();
            } catch (e) {
              console.log("errrrrorr");
              dispatch({ type: "UNDO", payload: Number(boardId) });
              // dispatch({ type: "add_board", payload: Number(boardId) });
              throw new Error("couldnt delete board");
            }
          }}
        >
          delete board
        </button>
        <div className={styles.boardCard}>
          <p>{state.boards[boardId].boardTitle}</p>
          {typeof boardId !== "string" && (
            <>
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
                onClick={() => {
                  if (typeof boardId !== "string")
                    (dispatch({
                      type: "rename_board",
                      payload: { boardId, inputBoardsValue },
                    }),
                      setIsEditingBoard(false));
                }}
              >
                apply new board title
              </button>
            </div>
          )}
          <button
            onClick={async () => {
              startTransition(() => {
                dispatch({ type: "add_column", payload: Number(boardId) });
              });
              const respectedColumnIds = state.columnIds.filter((el) => {
                return state.columns[el].boardId === Number(boardId);
              });
              const latestColumn =
                respectedColumnIds.length > 0
                  ? Math.max(...respectedColumnIds) + 1
                  : 0;
              try {
                await fakeRequest();
              } catch (e) {
                // dispatch({ type: "UNDO", payload: Number(boardId) });
                dispatch({
                  type: "delete_column",
                  payload: Number(latestColumn),
                });

                throw new Error("couldnt add a column");
              }
            }}
          >
            add column
          </button>
        </div>
      </div>
    </>
  );
}
