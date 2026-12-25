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
  const context = useContext(BoardContext);
  const [showSetTitle, setShowSetTitle] = useState(false);
  const [inputCardValue, setInputCardValue] = useState("");
  const card =
    context && modalSelectedCard !== undefined
      ? context.state.cards[modalSelectedCard]
      : undefined;

  useEffect(() => {
    if (!modalActive) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setModalActive(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [modalActive, setModalActive]);

  if (!context || !card) return null;

  return (
    <div
      className={`${styles.modal} ${modalActive ? styles.modal_active : ""}`}
      aria-hidden={!modalActive}
      onClick={() => setModalActive(false)}
    >
      <section
        className={styles.modal__content}
        role="dialog"
        aria-modal={modalActive}
        aria-labelledby="card-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className={styles.close}
          type="button"
          aria-label="Close card details"
          onClick={() => setModalActive(false)}
        >
          &times;
        </button>
        <h2 id="card-modal-title" className={styles.title}>
          {card.cardTitle}
        </h2>
        <p className={styles.cardId}>Card {card.cardId}</p>

        <section className={styles.tags} aria-label="Card tags">
          <h3>Tags</h3>
          {card.tagIds.length ? (
            <ul>
              {card.tagIds.map((tagId) => {
                const tag = context.state.tags[tagId];
                if (!tag) return null;
                return <li key={tagId}>{tag.tagTitle}</li>;
              })}
            </ul>
          ) : (
            <p>No tags assigned</p>
          )}
        </section>

        <div className={styles.actions}>
          <button type="button" onClick={() => setShowSetTitle((shown) => !shown)}>
            Rename card
          </button>
          <button
            type="button"
            className={styles.deleteButton}
            onClick={() => {
              context.dispatch({ type: "delete_card", payload: card.cardId });
              setModalActive(false);
            }}
          >
            Delete card
          </button>
        </div>

        {showSetTitle && (
          <form
            className={styles.renameForm}
            onSubmit={(event) => {
              event.preventDefault();
              context.dispatch({
                type: "rename_card",
                payload: { cardId: card.cardId, inputCardValue },
              });
              setInputCardValue("");
              setShowSetTitle(false);
            }}
          >
            <label htmlFor="card-title-input">New title</label>
            <input
              id="card-title-input"
              autoFocus
              type="text"
              value={inputCardValue}
              onChange={(event) => setInputCardValue(event.target.value)}
            />
            <button type="submit" disabled={!inputCardValue.trim()}>
              Apply new title
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
