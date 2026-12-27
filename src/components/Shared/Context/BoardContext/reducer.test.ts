import { expect, test } from "vitest";

import { reducer } from "./BoardContext";
import type { State } from "../../Types/ReducerStateType";
import type { Action } from "../../Types/ReducerStateType";
const initialState: State = {
  boards: {
    1: { boardId: 1, boardTitle: "todo" },
    2: { boardId: 2, boardTitle: "homework" },
  },
  boardIds: [1, 2],
  columns: {
    1: { boardId: 1, columnId: 1, columnTitle: "in the q to be done" },
    2: { boardId: 1, columnId: 2, columnTitle: "in progress" },
    3: { boardId: 1, columnId: 3, columnTitle: "done" },
  },
  columnIds: [1, 2, 3],
  cards: {
    1: {
      columnId: 1,
      cardId: 1,
      cardTitle: "router new version",
      tags: { 1: { tagId: 1, tagTitle: "frontend" } },
      tagIds: [],
    },
    2: {
      columnId: 2,
      cardId: 2,
      cardTitle: "useReducer",
      tags: {},
      tagIds: [],
    },
    3: {
      columnId: 2,
      cardId: 3,
      cardTitle: "normalization",
      tags: {},
      tagIds: [],
    },
    4: { columnId: 1, cardId: 4, cardTitle: "context", tags: {}, tagIds: [] },
  },
  cardIds: [1, 2, 3, 4],
  tags: {
    1: { tagId: 1, tagTitle: "fronted" },
    2: { tagId: 2, tagTitle: "backend" },
  },
  tagIds: [1, 2],
};

// "add_card"
test("добавить карточку", () => {
  const action: Action = { type: "add_card", payload: 1 };
  const result = reducer(initialState, action);
  expect(initialState.cardIds.length + 1).toBe(result.cardIds.length);
  expect(result.cards[result.cardIds.length].cardTitle).toBe("new");
  expect(result.cards[result.cardIds.length].columnId).toBe(action.payload);
});

// "delete_card"
test("удалить карточку", () => {
  const action: Action = { type: "delete_card", payload: 1 };
  const result = reducer(initialState, action);
  expect(result.cardIds.length).toBe(initialState.cardIds.length - 1);
  expect(result.cards[action.payload]).toBeUndefined();
});

// "rename_card"
test("переименовать карточку", () => {
  const action: Action = {
    type: "rename_card",
    payload: { cardId: 3, inputCardValue: "normalization" },
  };
  const result = reducer(initialState, action);
  expect(initialState.cardIds.length).toBe(result.cardIds.length);
  expect(initialState.cards[action.payload.cardId].cardTitle).toBe(
    result.cards[action.payload.cardId].cardTitle,
  );
});
// "add_10k_cards"
// test("добавить 10 000 карточек", () => {
//     const result = reducer()
// })
