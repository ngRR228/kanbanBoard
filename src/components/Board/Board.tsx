import { useContext, useEffect, useState, ViewTransition } from "react";
import { useParams } from "react-router";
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
  const { state } = context;

  const [searchQuery, setSearchQuery] = useState<string>("");

  // const filteredCards = !searchQuery
  //   ? state.cardIds
  //   : Object.values(state.cardIds).filter((el) => {
  //       if (
  //         state.cards[el].cardTitle
  //           .toLocaleLowerCase()
  //           .trim()
  //           .includes(searchQuery.toLowerCase().trim())
  //       ) {
  //         return el;
  //       }
  //     });

  const [selectedTags, setSelectedTags] = useState<TagType[]>([
    // { tagId: 1, tagTitle: "mepw" },
  ]);
  const filteredCards = Object.values(state.cardIds).filter((el) => {
    if (selectedTags.length <= 0) return true;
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
      res
    ) {
      return el;
    }
  });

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
                          filteredCards={filteredCards}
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
