import { useContext, useEffect, useState, ViewTransition } from "react";
import { useNavigate, useParams } from "react-router";
import { BoardContext } from "../Shared/Context/BoardContext/BoardContext";
import styles from "./Board.module.css";
import { ColumnComponent } from "../ColumnComponent/Column";
import { BoardComponent } from "../BoardComponent/BoardComponent";
import SearchComponent from "../SearchComponent/SearchComponent";
import type { TagType } from "../Shared/Types/TagType";

export default function Board() {
  const { boardId } = useParams();
  useEffect(() => {
    localStorage.setItem("boardId", JSON.stringify(boardId));
  }, [boardId]);

  const context = useContext(BoardContext);
  if (!context) return null;
  const { state, dispatch } = context;

  const [searchQuery, setSearchQuery] = useState<string>("");

  const [selectedTags, setSelectedTags] = useState<TagType[]>([
    // { tagId: 1, tagTitle: "mepw" },
  ]);
  const filteredCards = Object.values(state.cardIds).filter((el) => {
    const res =
      selectedTags.length > 0
        ? selectedTags.some((selectedTag) => {
            const cardTagIds = state.cards[el].tagIds;
            return cardTagIds.some((tagId) => tagId === selectedTag.tagId);
          })
        : false;
    if (
      state.cards[el].cardTitle
        .toLocaleLowerCase()
        .trim()
        .includes(searchQuery.toLowerCase().trim()) &&
      (selectedTags.length === 0 || res)
    ) {
      return true;
    }
  });

  const navigate = useNavigate();

  const handleKeyDown = (event: KeyboardEvent) => {
    // mac
    if (event.key.toLowerCase() === "z" && event.metaKey && !event.shiftKey) {
      event.preventDefault();
      console.log("undo mac");
      dispatch({ type: "UNDO", payload: Number(boardId) });
    }
    if (event.key.toLowerCase() === "z" && event.metaKey && event.shiftKey) {
      event.preventDefault();

      console.log("redo mac");
      dispatch({ type: "REDO", payload: Number(boardId) });
    }
    // ====
    // windows
    if (event.key.toLowerCase() === "z" && event.ctrlKey && !event.shiftKey) {
      event.preventDefault();
      console.log("undo windows");
      dispatch({ type: "UNDO", payload: Number(boardId) });
    }
    if (event.key.toLowerCase() === "z" && event.ctrlKey && event.shiftKey) {
      event.preventDefault();

      console.log("redo windows");
      dispatch({ type: "REDO", payload: Number(boardId) });
    }
    // ====
    if (event.key.toLowerCase() === "d" && event.ctrlKey) {
      event.preventDefault();

      console.log(state.boardIds);
      let nextBoardId =
        state.boardIds.length > 0 ? Math.max(...state.boardIds) + 1 : 1;
      // if (boardId !== undefined && typeof boardId !== "string") {
      dispatch({ type: "COPY", payload: { boardId, nextBoardId } });
      navigate(`/boards/${nextBoardId}`);
      //  }
    }
  };

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [state.boardIds]);

  // const channel = new BroadcastChannel("meow");
  // channel.postMessage("meow recieved");

  // channel.addEventListener("message", (event) => {
  //   console.log(event.data);
  // });
  return (
    <>
      <div className={styles.boardCard}>
        <SearchComponent
          searchQuery={searchQuery}
          state={state}
          setSearchQuery={setSearchQuery}
          selectedTags={selectedTags}
          setSelectedTags={setSelectedTags}
        />

        <div className={styles.board}>
          <ViewTransition>
            <BoardComponent boardId={boardId} />
          </ViewTransition>
        </div>
        <ul>
          <li className={styles.columns}>
            {state.columnIds.map(
              (columnId) =>
                state.columns[columnId].boardId === Number(boardId) && (
                  <ul key={columnId}>
                    <ViewTransition>
                      <li>
                        <ColumnComponent
                          filteredCards={filteredCards.filter(
                            (cardId) =>
                              state.cards[cardId]?.columnId === columnId,
                          )}
                          searchQuery={searchQuery}
                          key={columnId}
                          columnId={columnId}
                        />
                      </li>
                    </ViewTransition>
                  </ul>
                ),
            )}
          </li>
        </ul>
      </div>
    </>
  );
}
