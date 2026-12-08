import { useContext, useState } from "react";
import { BoardContext } from "../components/Shared/Context/BoardContext/BoardContext";
import styles from "./Modal.module.css";

type ModalProps = {
  modalActive: boolean;
  setModalActive: React.Dispatch<React.SetStateAction<boolean>>;
  selectedCard: number | undefined;
};
export default function Modal({
  modalActive,
  setModalActive,
  selectedCard,
}: ModalProps) {

  const cardId = selectedCard;
  const context = useContext(BoardContext);
  if (!context) return null;
  const [showSetTitle, setShowSetTitle] = useState<boolean>(false);
  const [inputCardValue, setInputCardValue] = useState<string>("");
  const { state, dispatch } = context;

    if(cardId !== undefined){
        const card = state.cards[cardId] 
        if (!card ) return null;
    }

  return (
    <div
      className={`${styles.modal} ? ${modalActive ? styles.modal_active : ""}`}
      onClick={() => setModalActive(false)}
    >
      <div
        className={styles.modal__content}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="">
          {selectedCard !== undefined && (
            <>
              <p onClick={() => setModalActive(false)}>&times;</p>
              <p>{state.cards[selectedCard].cardTitle}</p>
              <p>{state.cards[selectedCard].cardId}</p>
              <button
                onClick={() => {
                  setShowSetTitle(!showSetTitle);
                }}
              >
                rename card
              </button>
              <button
                onClick={() => {
                  if (cardId !== undefined)
                    dispatch({
                      type: "delete_card",
                      payload: cardId,
                    });
                }}
              >
                delete card
              </button>
            </>
          )}
          {showSetTitle && (
            <div className="">
              <input
                type="text"
                value={inputCardValue}
                onChange={(e) => setInputCardValue(e.target.value)}
              />
              <button
                onClick={() => {
                  if (cardId !== undefined) {
                    dispatch({
                      type: "rename_card",
                      payload: { cardId, inputCardValue },
                    });
                    setInputCardValue("");
                    setShowSetTitle(false);
                  }
                }}
              >
                apply new title
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
