import { Link } from "react-router";
import styles from "./Boards.module.css";
import { useContext } from "react";
import { BoardContext } from "../Shared/Context/BoardContext/BoardContext";

export default function Boards() {
  console.log("Boards rendered");
  const boardContext = useContext(BoardContext);
  if (!boardContext) return null;
  const { state, dispatch } = boardContext;

  return (
    <>
      <h1>Boards</h1>
      <button onClick={() => dispatch({ type: "add_board", payload: 1488 })}>
        add new board
      </button>
      <div className={styles.columns}>
        {state.boardIds.map((id: number) => (
          <ul key={id}>
            <li>{state.boards[id].boardId}</li>
            <li>{state.boards[id].boardTitle}</li>
            <button
              onClick={() => dispatch({ type: "delete_board", payload: id })}
            >
              delete
            </button>
            <Link to={`/boards/${id}`}>click</Link>
          </ul>
        ))}
      </div>
    </>
  );
}
