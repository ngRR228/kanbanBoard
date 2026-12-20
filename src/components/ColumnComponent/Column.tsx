import { useContext, useEffect, useState } from "react";
import { BoardContext } from "../Shared/Context/BoardContext/BoardContext";
import { CardComponent } from "../CardComponent/CardComponent";
import styles from "./Column.module.css";
import type { CardsType } from "../Shared/Types/ReducerStateType";
import { fakeRequest } from "../../fakeBackend/app";
import { ToastContext } from "../Shared/Context/ToastContext/ToastContext";

type ColumnComponentProps = {
  columnId: number;
  filteredCards: CardsType[] | number[];
  searchQuery: string;
};

export function ColumnComponent({
  columnId,
  filteredCards,
  searchQuery,
}: ColumnComponentProps) {
  const boardCcontext = useContext(BoardContext);
  if (!boardCcontext) return null;
  const { state, dispatch } = boardCcontext;

  const toastContext = useContext(ToastContext);
  if (!toastContext) return null;
  const { setToastMessage } = toastContext;

  const [isEditingColumn, setIsEditingColumn] = useState(false);
  const [inputColumnValue, setInputColumnValue] = useState("");
  const [selectedColumnId, setSelectedColumnId] = useState<number>();
  const column = state.columns[columnId];

  const handleKeyDown = (event: KeyboardEvent) => {
    if (
      event.target instanceof HTMLInputElement ||
      event.target instanceof HTMLTextAreaElement
    ) {
      return;
    }
    if (event.key.toLowerCase() === "n" && selectedColumnId !== undefined) {
      event.preventDefault();
      dispatch({ type: "add_card", payload: selectedColumnId });
    }
  };

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);

    return () => removeEventListener("keydown", handleKeyDown);
  }, [selectedColumnId]);
  if (!column) return null;

  return (
    <div
      onScroll={(e) => {
        console.log(e.currentTarget.scrollTop);
      }}
      className={`${styles.columns} ${selectedColumnId === columnId ? styles.active : ""}`}
      onClick={() => {
        console.log(columnId);

        // setSelectedColumnId(columnId);
        selectedColumnId !== undefined
          ? setSelectedColumnId(undefined)
          : setSelectedColumnId(columnId);
      }}
      onDragOver={(event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
      }}
      onDrop={(event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        const cardId: number = Number(event.dataTransfer.getData("cardId"));
        dispatch({ type: "drag_card", payload: { cardId, columnId } });
      }}
    >
      {/* <button
        onClick={(e) => {
          e.stopPropagation();
          setSelectedColumnId(null);
        }}
      >
        reset N
      </button> */}
      <ul>
        <li>{column.columnTitle}</li>
        <li>{column.columnId}</li>

        <li>
          <button onClick={() => setIsEditingColumn(!isEditingColumn)}>
            Rename column
          </button>
        </li>

        {isEditingColumn && (
          <li>
            <input
              type="text"
              value={inputColumnValue}
              onChange={(e) => setInputColumnValue(e.target.value)}
              placeholder="Enter column title"
            />

            <button
              onClick={async () => {
                dispatch({
                  type: "rename_column",
                  payload: {
                    columnId,
                    inputColumnValue,
                  },
                });

                setIsEditingColumn(false);
                setInputColumnValue("");

                try {
                  await fakeRequest();
                } catch (e) {
                  dispatch({
                    type: "ROLLBACK",
                  });
                  setToastMessage("failed to rename the column");
                }
              }}
            >
              Apply new title
            </button>
          </li>
        )}

        <li>
          <button
            onClick={async () => {
              dispatch({
                type: "delete_column",
                payload: columnId,
              });

              try {
                await fakeRequest();
              } catch (e) {
                dispatch({
                  type: "ROLLBACK",
                });
                setToastMessage("failed to delete the column");
              }
            }}
          >
            Delete column
          </button>
        </li>
        <li>
          <button
            onClick={async () => {
              dispatch({
                type: "add_card",
                payload: columnId,
              });

              try {
                await fakeRequest();
              } catch (e) {
                dispatch({
                  type: "ROLLBACK",
                });
                setToastMessage("failed to add the card");
              }
            }}
          >
            Add card
          </button>
          <button
            onClick={() => {
              dispatch({ type: "add_10k_cards", payload: columnId });
            }}
          >
            add 10k cards
          </button>
        </li>
      </ul>
      <CardComponent
        filteredCards={filteredCards}
        columnId={columnId}
        searchQuery={searchQuery}
      />
    </div>
  );
}
