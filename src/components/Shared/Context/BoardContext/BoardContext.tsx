import {
  createContext,
  useEffect,
  useReducer,
  useState,
  type ReactNode,
} from "react";
import type { State } from "../../Types/ReducerStateType";
import type { BoardContextType } from "../../Types/ContextBoardType";
import type { Action } from "../../Types/ReducerStateType";
import { useLocalStorage } from "../../Hooks/useLocalStorage";
import {
  historyReducer,
  historyState,
  type HistoryStateType,
} from "../../ReducerForHotKeys/ReducerForHotKeys";

type BoardProviderProps = {
  children: ReactNode;
};
export const BoardContext = createContext<BoardContextType | null>(null);

export function reducer(state: State, action: Action) {
  if (action.type === "delete_board") {
    let copyBoards = { ...state.boards };
    let copyBoardIds = [...state.boardIds];
    let copyColumns = { ...state.columns };
    let copyColumnIds = [...state.columnIds];
    let copyCards = { ...state.cards };
    let copyCardIds = [...state.cardIds];

    delete copyBoards[action.payload];

    let boardsColumnIds = copyColumnIds.filter(
      (el) => copyColumns[el].boardId === action.payload,
    );
    boardsColumnIds.forEach((id) => delete copyColumns[id]);
    copyColumnIds = copyColumnIds.filter((id) => !boardsColumnIds.includes(id));
    console.log(copyColumnIds);

    copyBoardIds = copyBoardIds.filter((id) => id !== action.payload);

    let columnsCardIds = copyCardIds.filter((el) =>
      boardsColumnIds.includes(copyCards[el].columnId),
    );
    copyCardIds = copyCardIds.filter((el) => !columnsCardIds.includes(el));
    columnsCardIds.forEach((id) => delete copyCards[id]);
    console.log(columnsCardIds);

    return {
      ...state,
      boards: copyBoards,
      boardIds: copyBoardIds,
      columnIds: copyColumnIds,
      columns: copyColumns,
      cardIds: copyCardIds,
      cards: copyCards,
    };
  }

  if (action.type === "add_board") {
    let copyBoardIds = { ...state.boardIds };
    let arrayBoardIds = Object.values(copyBoardIds) as number[];
    let max = arrayBoardIds.length > 0 ? Math.max(...arrayBoardIds) + 1 : 1;
    copyBoardIds = [...state.boardIds, max];
    let copyBoards = { ...state.boards };
    copyBoards[max] = { boardId: max, boardTitle: "new board" };

    return { ...state, boards: copyBoards, boardIds: copyBoardIds };
  }

  if (action.type === "delete_column") {
    let copyColumns = { ...state.columns };
    delete copyColumns[action.payload];

    let copyColumnIds = [...state.columnIds];
    copyColumnIds = copyColumnIds.filter((id) => id !== action.payload);

    let copyCards = { ...state.cards };
    let copyCardIds = [...state.cardIds];
    for (const card of Object.values(state.cards)) {
      if (card.columnId === action.payload) {
        delete copyCards[card.cardId];
        copyCardIds = copyCardIds.filter((id) => id !== card.cardId);
      }
    }
    return {
      ...state,
      columnIds: copyColumnIds,
      columns: copyColumns,
      cards: copyCards,
      cardIds: copyCardIds,
    };
  }

  if (action.type === "delete_card") {
    let copyCardIds = [...state.cardIds];
    copyCardIds = copyCardIds.filter((el) => el !== action.payload);

    let copyCards = { ...state.cards };
    delete copyCards[action.payload];

    return { ...state, cardIds: copyCardIds, cards: copyCards };
  }

  if (action.type === "add_card") {
    let copyCard = { ...state.cards };
    let copyCardIds: number[] = [...state.cardIds];
    let copyCardTags = {};
    let copyCardTagIds: number[] = [];
    let meow = Object.values(copyCardIds) as number[];

    let max = meow.length > 0 ? Math.max(...meow) + 1 : 1;
    copyCardIds = [...state.cardIds, max];
    copyCard[max] = {
      columnId: action.payload,
      cardId: max,
      cardTitle: "new",
      tags: copyCardTags,
      tagIds: copyCardTagIds,
    };

    return { ...state, cards: copyCard, cardIds: copyCardIds };
  }
  if (action.type === "add_10k_cards") {
    let copyCard = { ...state.cards };
    let copyCardIds: number[] = [...state.cardIds];
    let copyCardTags = {};
    let copyCardTagIds: number[] = [];
    for (let i = 0; i < 10000; i++) {
      let meow = Object.values(copyCardIds) as number[];

      let max = meow.length > 0 ? Math.max(...meow) + 1 : 1;
      copyCardIds = [...copyCardIds, max];
      copyCard[max] = {
        columnId: action.payload,
        cardId: max,
        cardTitle: "new",
        tags: copyCardTags,
        tagIds: copyCardTagIds,
      };
    }
    return { ...state, cards: copyCard, cardIds: copyCardIds };
  }

  if (action.type === "add_column") {
    let copyColumnIds = [...state.columnIds];
    let arrayCopyColumnIds = Object.values(copyColumnIds) as number[];
    let max =
      arrayCopyColumnIds.length > 0 ? Math.max(...arrayCopyColumnIds) + 1 : 1;
    copyColumnIds = [...state.columnIds, max];

    let copyColumns = { ...state.columns };
    copyColumns[max] = {
      boardId: action.payload,
      columnId: max,
      columnTitle: "new column",
    };

    return { ...state, columns: copyColumns, columnIds: copyColumnIds };
  }
  if (action.type === "rename_board") {
    const boardId = Number(action.payload.boardId);
    let copyBoards = { ...state.boards };
    let copyBoard = { ...state.boards[boardId] };

    copyBoard.boardTitle = action.payload.inputBoardsValue;
    if (typeof boardId === "number")
      copyBoards[boardId] = {
        boardId: copyBoard.boardId,
        boardTitle: copyBoard.boardTitle,
      };

    return { ...state, boards: copyBoards };
  }
  if (action.type === "rename_column") {
    const copyColumns = { ...state.columns };
    const copyColumn = { ...state.columns[action.payload.columnId] };

    copyColumn.columnTitle = action.payload.inputColumnValue;
    copyColumns[action.payload.columnId] = copyColumn;

    return { ...state, columns: copyColumns };
  }
  if (action.type === "rename_card") {
    const copyCards = { ...state.cards };
    const copyCard = { ...state.cards[action.payload.cardId] };

    copyCard.cardTitle = action.payload.inputCardValue;
    copyCards[action.payload.cardId] = copyCard;

    return { ...state, cards: copyCards };
  }
  if (action.type === "drag_card") {
    let copyCards = { ...state.cards };
    let copyCard = { ...copyCards[action.payload.cardId] };

    copyCard.columnId = action.payload.columnId;
    copyCards[action.payload.cardId] = copyCard;
    return { ...state, cards: copyCards };
  }
  if (action.type === "add_tag") {
    let copyTags = { ...state.tags };
    let copyTagIds = [...state.tagIds];
    let newTagId = copyTagIds.length > 0 ? Math.max(...copyTagIds) + 1 : 1;
    // !!!
    copyTagIds = [...copyTagIds, newTagId];
    copyTags[newTagId] = {
      ...copyTags,
      tagId: newTagId,
      tagTitle: action.payload,
    };
    return { ...state, tagIds: copyTagIds, tags: copyTags };
  }
  if (action.type === "delete_tag") {
    let copyTagIds = [...state.tagIds];
    copyTagIds = copyTagIds.filter((id) => id !== action.payload);

    let copyTags = { ...state.tags };

    let cardsWithDeletedTags = state.cardIds.filter((el) =>
      state.cards[el].tagIds.includes(action.payload),
    );

    let copyCards = {
      ...state.cards,
    };

    cardsWithDeletedTags.forEach((el) => {
      const copyCard = {
        ...copyCards[el],
        tags: { ...copyCards[el].tags },
        tagIds: [...copyCards[el].tagIds],
      };
      delete copyCard.tags[action.payload];
      copyCard.tagIds = copyCard.tagIds.filter((id) => id !== action.payload);

      copyCards[el] = copyCard;
    });

    delete copyTags[action.payload];

    console.log(copyCards);

    return { ...state, cards: copyCards, tagIds: copyTagIds, tags: copyTags };
  }
  if (action.type === "assign_tag") {
    const cardId = action.payload.cardId;
    const tagId = action.payload.tagId;
    const tagTitle = action.payload.tagTitle;

    const copyCard = {
      ...state.cards[cardId],
      tags: { ...state.cards[cardId].tags },
      tagIds: [...state.cards[cardId].tagIds],
    };

    copyCard.tagIds = [...copyCard.tagIds, tagId];
    copyCard.tags[tagId] = { tagId: tagId, tagTitle: tagTitle };

    return {
      ...state,
      cards: {
        ...state.cards,
        [cardId]: copyCard,
      },
    };
  }
  if (action.type === "disassign_tag") {
    const cardId = action.payload.cardId;
    const tagId = action.payload.tagId;

    let copyCard = {
      ...state.cards[cardId],
      tags: { ...state.cards[cardId].tags },
      tagIds: [...state.cards[cardId].tagIds],
    };

    let cardTags = { ...copyCard.tags };
    delete cardTags[tagId];

    let copyTgIds = [...copyCard.tagIds];
    let newTagIds = copyTgIds.filter((id) => id !== tagId);

    copyCard.tags = cardTags;
    copyCard.tagIds = newTagIds;

    return {
      ...state,
      cards: { ...state.cards, [cardId]: copyCard },
    };
  }
  return state;
}
export default function BoardProvider({ children }: BoardProviderProps) {
  const [state, dispatch] = useReducer(
    historyReducer,
    historyState,
    (historyState) => {
      const saved = localStorage.getItem("reducer");
      return saved ? (JSON.parse(saved) as HistoryStateType) : historyState;
    },
  );
  const [newState, setNewState] = useState<HistoryStateType>(state);

  useEffect(() => {
    const channel = new BroadcastChannel("my-channel");
    channel.postMessage(state);
    channel.addEventListener("message", (event) => {
      setNewState(event.data);
    });
  }, [state]);

  useLocalStorage("reducer", newState);
  return (
    <BoardContext.Provider value={{ state: newState.present, dispatch }}>
      {children}
    </BoardContext.Provider>
  );
}
