import React, { useContext, useEffect, useRef, useState } from "react";
import { BoardContext } from "../Shared/Context/BoardContext/BoardContext";
import Modal from "../../Modal/Modal";
import { ToastContext } from "../Shared/Context/ToastContext/ToastContext";
import { fakeRequest } from "../../fakeBackend/app";
import styles from "./CardComponent.module.css";
type CardComponentProps = {
  columnId: number;
  filteredCards: number[];
  searchQuery: string;
};

export function CardComponent({
  searchQuery,
  filteredCards,
}: CardComponentProps) {
  const boardContext = useContext(BoardContext);

  const toastContext = useContext(ToastContext);

  const [isEditingCard, setIsEditingCard] = useState(false);
  const [selectedCard, setSelectedCard] = useState<number>();
  const [inputCardValue, setInputCardValue] = useState("");
  const [tagPickerCard, setTagPickerCard] = useState<number>();

  const [modalActive, setModalActive] = useState(false);
  const [modalSelectedCard, setModalSelectedCard] = useState<number>();

  const [cardIndexes, setCardsIndexes] = useState(filteredCards.slice(0, 12));

  const [topHeight, setTopHeight] = useState<number>(0);
  // The virtualizer assumes every row has the same outer height. Keep this in
  // sync with .card's fixed, border-box height and remove list item margins.
  const cardHeight = 200;

  const [bottomHeight, setBottomHeight] = useState<number>(
    Math.max(0, filteredCards.length - 12) * cardHeight,
  );

  const listRef = useRef<HTMLUListElement>(null);

  function handleScroll(event: React.UIEvent<HTMLUListElement>) {
    const element = event.currentTarget;
    const currentScrollTop = element.scrollTop;
    const startIndex = Math.max(
      0,
      Math.floor(currentScrollTop / cardHeight - 10),
    );
    const endIndex = Math.min(
      filteredCards.length,
      Math.ceil((currentScrollTop + element.clientHeight) / cardHeight) + 10,
    );

    const visibleCards = filteredCards.slice(startIndex, endIndex);
    setCardsIndexes(visibleCards);

    const topH = startIndex * cardHeight;
    const bottomH = (filteredCards.length - endIndex) * cardHeight;
    setTopHeight(topH);
    setBottomHeight(bottomH);
  }

  useEffect(() => {
    const scrollTop = listRef.current?.scrollTop ?? 0;

    const startIndex = Math.max(0, Math.floor(scrollTop / cardHeight - 10));

    const endIndex = Math.min(
      filteredCards.length,
      Math.ceil(
        (scrollTop + (listRef.current?.clientHeight ?? 400)) / cardHeight,
      ) + 10,
    );

    setCardsIndexes(filteredCards.slice(startIndex, endIndex));
    setTopHeight(startIndex * cardHeight);
    setBottomHeight((filteredCards.length - endIndex) * cardHeight);
  }, [filteredCards]);

  useEffect(() => {
    listRef.current?.scrollTo(0, 0);
  }, [searchQuery]);
  if (!boardContext || !toastContext) return null;
  const { state, dispatch } = boardContext;
  const { setToastMessage } = toastContext;

  return (
    <>
      <ul
        ref={listRef}
        className={styles.cardList}
        onScroll={(event) => handleScroll(event)}
        style={{ height: "400px" }}
      >
        <li style={{ height: topHeight }}></li>
        {cardIndexes.map((el) => {
          const cardId = el;
          const card = state.cards[cardId];
          //   if (!card || card.columnId !== columnId) return null;
          if (!card) return null;
          return (
            <li
              className={styles.card}
              style={{
                height: `${cardHeight}px`,
              }}
              onClick={() => {
                setModalActive(!modalActive);
                setModalSelectedCard(cardId);
              }}
              key={cardId}
              draggable
              onDragStart={(event: React.DragEvent<HTMLLIElement>) => {
                event.dataTransfer.setData("cardId", String(cardId));
              }}
            >
              <ul className={styles.labels}>
                {state.cards[cardId].tagIds.map((tagId) => (
                  <li key={state.tags[tagId]?.tagId}>
                    <button
                      onClick={async (e) => {
                        e.stopPropagation();
                        dispatch({
                          type: "disassign_tag",
                          payload: {
                            cardId: cardId,
                            tagId: state.tags[tagId].tagId,
                            tagTitle: state.tags[tagId].tagTitle,
                          },
                        });
                        try {
                          await fakeRequest();
                        } catch (e) {
                          setToastMessage(
                            "failed to disassign tag to the card",
                          );
                        }
                      }}
                      aria-label={`Remove ${state.tags[tagId]?.tagTitle}`}
                    >
                      &times;
                    </button>
                    <p>{state.cards[cardId].tags[tagId]?.tagTitle} </p>
                  </li>
                ))}
              </ul>
              <p className={styles.title}>{card.cardTitle}</p>
              <p className={styles.id}>Card {card.cardId}</p>
              {tagPickerCard === cardId && (
                <div className={styles.picker}>
                  {state.tagIds.map((tagId) => (
                    <button
                      key={tagId}
                      onClick={async (e) => {
                        e.stopPropagation();
                        dispatch({
                          type: "assign_tag",
                          payload: {
                            cardId: cardId,
                            tagId: state.tags[tagId].tagId,
                            tagTitle: state.tags[tagId].tagTitle,
                          },
                        });
                        try {
                          await fakeRequest();
                        } catch (e) {
                          dispatch({ type: "ROLLBACK" });
                          console.log("asju");

                          setToastMessage("failed to  assign tag to the card");
                        }
                      }}
                    >
                      {state.tags[tagId].tagTitle}
                    </button>
                  ))}
                </div>
              )}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedCard(cardId);
                  setIsEditingCard(
                    selectedCard === cardId ? !isEditingCard : true,
                  );
                }}
              >
                Rename card
              </button>
              <button
                aria-expanded={tagPickerCard === cardId}
                onClick={(e) => {
                  e.stopPropagation();

                  setTagPickerCard(
                    tagPickerCard === cardId ? undefined : cardId,
                  );
                }}
              >
                Assign tag
              </button>
              {selectedCard === cardId && isEditingCard && (
                <div className={styles.rename}>
                  <input
                    type="text"
                    value={inputCardValue}
                    onClick={(e) => e.stopPropagation()}
                    onChange={(e) => {
                      setInputCardValue(e.target.value);
                    }}
                    placeholder="Enter card title"
                  />

                  <button
                    onClick={async (e) => {
                      e.stopPropagation();
                      dispatch({
                        type: "rename_card",
                        payload: { cardId, inputCardValue },
                      });

                      setIsEditingCard(false);
                      setInputCardValue("");

                      try {
                        await fakeRequest();
                      } catch (e) {
                        dispatch({ type: "ROLLBACK" });
                        setToastMessage("failed to rename the card");
                      }
                    }}
                  >
                    Apply new title
                  </button>
                </div>
              )}
              <button
                onClick={async (e) => {
                  e.stopPropagation();

                  dispatch({
                    type: "delete_card",
                    payload: cardId,
                  });
                  try {
                    await fakeRequest();
                  } catch (e) {
                    dispatch({ type: "ROLLBACK" });
                    setToastMessage("failed to delete the card");
                  }
                }}
              >
                Delete card
              </button>
            </li>
          );
        })}

        <li style={{ height: bottomHeight }}></li>
      </ul>
      <Modal
        modalActive={modalActive}
        setModalActive={setModalActive}
        modalSelectedCard={modalSelectedCard}
      />
    </>
  );
}
