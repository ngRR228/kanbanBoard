import React, { useContext, useState } from "react";
import { BoardContext } from "../Shared/Context/BoardContext/BoardContext";
import type { CardsType } from "../Shared/Types/ReducerStateType";
import Modal from "../../Modal/Modal";
import { ToastContext } from "../Shared/Context/ToastContext/ToastContext";
import { fakeRequest } from "../../fakeBackend/app";

type CardComponentProps = {
  columnId: number;
  filteredCards: CardsType[] | number[];
  searchQuery: string;
};

export function CardComponent({ columnId, filteredCards }: CardComponentProps) {
  const boardContext = useContext(BoardContext);
  if (!boardContext) return null;
  const { state, dispatch } = boardContext;

  const toastContext = useContext(ToastContext);
  if (!boardContext) return null;
  const { setToastMessage } = toastContext;

  const [isEditingCard, setIsEditingCard] = useState(false);
  const [selectedCard, setSelectedCard] = useState<number>();
  const [inputCardValue, setInputCardValue] = useState("");
  const [showTags, setShowTags] = useState(false);

  const [modalActive, setModalActive] = useState(false);
  const [modalSelectedCard, setModalSelectedCard] = useState<number>();

  return (
    <div>
      <ul>
        {filteredCards.map((el) => {
          const cardId = el;
          const card = state.cards[cardId];
          if (!card || card.columnId !== columnId) return null;
          return (
            <li
              onClick={() => {
                setModalActive(!modalActive);
                setModalSelectedCard(cardId);
                console.log("card is opem");
              }}
              key={cardId}
              draggable
              onDragStart={(event: React.DragEvent<HTMLLIElement>) => {
                event.dataTransfer.setData("cardId", String(cardId));
              }}
            >
              <ul>
                card tags:
                {state.cards[cardId].tagIds.map((tagId) => (
                  <div key={state.tags[tagId].tagId} className="w-10 h-5   ">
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
                      className=" cursor-pointer"
                    >
                      &times;
                    </button>
                    <p>{state.cards[cardId].tags[tagId].tagTitle} </p>
                  </div>
                ))}
              </ul>
              <p>{card.cardTitle}</p>
              <span>
                {showTags && (
                  <>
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

                            setToastMessage(
                              "failed to  assign tag to the card",
                            );
                          }
                        }}
                      >
                        {state.tags[tagId].tagTitle}
                      </button>
                    ))}
                  </>
                )}
              </span>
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
                onClick={(e) => {
                  e.stopPropagation();

                  !showTags ? setShowTags(true) : setShowTags(false);
                }}
              >
                assign tag
              </button>
              {selectedCard === cardId && isEditingCard && (
                <div>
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
        <Modal
          modalActive={modalActive}
          setModalActive={setModalActive}
          modalSelectedCard={modalSelectedCard}
        />
      </ul>
    </div>
  );
}
