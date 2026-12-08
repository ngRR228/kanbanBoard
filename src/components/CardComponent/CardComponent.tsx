
import React, { useContext, useState, useTransition } from "react";
import { BoardContext } from "../Shared/Context/BoardContext/BoardContext";
import type { CardsType } from "../Shared/Types/ReducerStateType";
import Modal from "../../Modal/Modal";
import styles from "./CardComponent.module.css";

type CardComponentProps = {
  columnId: number,
  filteredCards: CardsType[] | number[],
  searchQuery: string ,
};

export function CardComponent({ columnId , filteredCards  }: CardComponentProps) {
        console.log(filteredCards);

const[isPending , startTransition] = useTransition()
  const context = useContext(BoardContext);
  const [isEditingCard, setIsEditingCard] = useState(false);
  const [selectedCard, setSelectedCard] = useState<number>();
  const [inputCardValue, setInputCardValue] = useState("");
  const[modalActive ,  setModalActive] = useState(false)

  if (!context) return null;

const { state, dispatch } = context;  

  return (
<div onClick={() => modalActive ?  setModalActive(false) : setModalActive(true)}>
     <ul className={styles.cardList}>
      {filteredCards.map((el) => {
        
        const cardId = Number(el)
        const card = state.cards[cardId] 
        if (!card || card.columnId !== columnId) return null;
        return (  
          <li key={cardId} className={styles.card} onClick={() => setSelectedCard(cardId)}
        draggable 
         onDragStart={(event: React.DragEvent<HTMLLIElement>) => {
            event.dataTransfer.setData("cardId" , String(cardId))
        }}>
            <p className={styles.cardTitle}>{card.cardTitle}</p>
            <p className={styles.cardId}>{card.cardId}</p>
            <div className={styles.cardActions}>
            <button className={styles.renameButton} 
              onClick={(e) => {
                e.stopPropagation()
                setSelectedCard(cardId);
                setIsEditingCard(
                  selectedCard === cardId ? !isEditingCard : true
                );
              }}
            >
              Rename card
            </button>
            <button className={styles.deleteButton}
              onClick={(e) => {
                startTransition(() => {
                e.stopPropagation()
                dispatch({
                  type: "delete_card",
                  payload: cardId,
                })
                })
              }
            }
            >
              Delete card
            </button>
            </div>

            {selectedCard === cardId && isEditingCard && (
              <div className={styles.cardEditor} onClick={(e) => e.stopPropagation()}>
                <input
                  type="text"
                  value={inputCardValue}
                  onChange={(e) =>
                  setInputCardValue(e.target.value)}
                  placeholder="Enter card title"
                />

                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    dispatch({
                      type: "rename_card",
                      payload: { cardId, inputCardValue },
                    });

                    setIsEditingCard(false);
                    setInputCardValue("");
                  }}
                >
                  Apply new title
                </button>
              </div>
            )}
          </li>
        );
      })}
    </ul> 
<Modal modalActive = {modalActive} setModalActive={setModalActive} selectedCard = {selectedCard}/>
</div>
  );
}
