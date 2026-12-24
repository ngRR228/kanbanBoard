import { useContext, useEffect, useState } from "react";
import { BoardContext } from "../components/Shared/Context/BoardContext/BoardContext";
import styles from "./Modal.module.css";

type ModalProps = {
  modalActive: boolean;
  setModalActive: React.Dispatch<React.SetStateAction<boolean>>;
  modalSelectedCard: number | undefined;
};
export default function Modal({
  modalActive,
  setModalActive,
  modalSelectedCard,
}: ModalProps) {
  const cardId = modalSelectedCard;
  const context = useContext(BoardContext);
  if (!context) return null;
  const [showSetTitle, setShowSetTitle] = useState<boolean>(false);
  const [inputCardValue, setInputCardValue] = useState<string>("");
  const { state, dispatch } = context;

  if (cardId !== undefined) {
    const card = state.cards[cardId];
    if (!card) return null;
  }

  const closeModalOnEsc = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      setModalActive(false);
    }
  };
  useEffect(() => {
    window.addEventListener("keydown", closeModalOnEsc);

    return () => window.removeEventListener("keydown", closeModalOnEsc);
  }, []);

  return (
    <div
      className={`${styles.modal} ${modalActive ? styles.modal_active : ""}`}
      onClick={() => setModalActive(false)}
    >
      <div
        className={styles.modal__content}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="">
          {modalSelectedCard !== undefined && (
            <>
              {state.cards[modalSelectedCard].tagIds.map((tagId) => (
                <div className="">
                  <h3>tags:</h3>
                  <p>{state.cards[modalSelectedCard].tags[tagId].tagId}</p>
                  <p>{state.cards[modalSelectedCard].tags[tagId].tagTitle}</p>
                </div>
              ))}
              <p onClick={() => setModalActive(false)}>&times;</p>
              <p>{state.cards[modalSelectedCard].cardTitle}</p>
              <p>{state.cards[modalSelectedCard].cardId}</p>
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
                  setModalActive(false);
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
