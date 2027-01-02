import { describe, expect, it, test } from "vitest";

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

describe("card actions", () => {
  test("добавить карточку", () => {
    const action: Action = { type: "add_card", payload: 1 };
    const copyInitialState = structuredClone(initialState);
    const result = reducer(initialState, action);
    expect(initialState).toEqual(copyInitialState);
    expect(initialState.cardIds.length + 1).toBe(result.cardIds.length);
    expect(result.cards[result.cardIds.length].cardTitle).toBe("new");
    expect(result.cards[result.cardIds.length].columnId).toBe(action.payload);
  });
  // "delete_card"
  test("удалить карточку", () => {
    const copyInitialState = structuredClone(initialState);
    const action: Action = { type: "delete_card", payload: 1 };
    expect(copyInitialState).toEqual(initialState);
    const result = reducer(initialState, action);
    expect(copyInitialState).toEqual(initialState);
    expect(result.cardIds.length).toBe(initialState.cardIds.length - 1);
    expect(result.cards[action.payload]).toBeUndefined();
  });

  // "rename_card"
  test("переименовать карточку", () => {
    const action: Action = {
      type: "rename_card",
      payload: { cardId: 3, inputCardValue: "new title" },
    };
    const copyInitialState = structuredClone(initialState);
    const result = reducer(initialState, action);
    expect(copyInitialState).toEqual(initialState);
    expect(initialState.cardIds.length).toBe(result.cardIds.length);
    expect(result.cards[action.payload.cardId].cardTitle).toBe("new title");
  });
  //"add_10k_cards"
  test("добавить 10 000 карточек", () => {
    const action: Action = { type: "add_10k_cards", payload: 2 };
    const copyInitialState = structuredClone(initialState);
    const result = reducer(initialState, action);
    expect(copyInitialState).toEqual(initialState);
    expect(initialState.cardIds.length + 10000).toBe(result.cardIds.length);
    expect(result.columns[action.payload].columnId).toBe(action.payload);
    const newCardIds = result.cardIds.slice(initialState.cardIds.length);
    expect(newCardIds.length).toBe(10000);
    expect(new Set(result.cardIds).size).toBe(result.cardIds.length);
  });

  test("переместить карточку", () => {
    const action: Action = {
      type: "drag_card",
      payload: { cardId: 1, columnId: 1 },
    };
    const copyInitialState = structuredClone(initialState);
    const result = reducer(initialState, action);
    expect(copyInitialState).toEqual(initialState);
    expect(result.cards[action.payload.cardId].columnId).toEqual(
      action.payload.columnId,
    );
    expect(result.cards[action.payload.cardId].columnId).toEqual(
      result.columns[action.payload.columnId].columnId,
    );
  });
});

describe("column actions", () => {
  test("добавить колонну", () => {
    const action: Action = { type: "add_column", payload: 1 };
    const copyInitialState = structuredClone(initialState);
    const result = reducer(initialState, action);
    expect(copyInitialState).toEqual(initialState);
    expect(initialState.columnIds.length + 1).toEqual(result.columnIds.length);
    expect(result.columns[result.columnIds.length - 1].boardId).toEqual(
      action.payload,
    );
  });
  //   | { type: "rename_column"; payload: RenameColumnType }
  it("переименовать колонну", () => {
    const copyInitialState = structuredClone(initialState);
    const action: Action = {
      type: "rename_column",
      payload: { columnId: 1, inputColumnValue: "meow" },
    };
    const result = reducer(initialState, action);
    expect(copyInitialState).toEqual(initialState);
    expect(result.columns[action.payload.columnId].columnTitle).toBe("meow");
    expect(result.columns[action.payload.columnId].columnId).toEqual(
      action.payload.columnId,
    );
  });
});

describe("board actions", () => {
  //{ type: "add_board"; payload: number }

  test("добавить доску", () => {
    const copyInitialState = structuredClone(initialState);
    const action: Action = { type: "add_board", payload: 1 };
    const result = reducer(initialState, action);
    expect(copyInitialState).toEqual(initialState);
    expect(initialState.boardIds.length + 1).toEqual(result.boardIds.length);
    expect(result.boards[result.boardIds.length].boardTitle).toBe("new board");
    expect(result.boards[initialState.boardIds.length + 1].boardId).toEqual(
      result.boardIds.length,
    );
  });

  //   | { type: "delete_board"; payload: number }
  test("удалить доску", () => {
    const copyInitialState = structuredClone(initialState);
    const action: Action = { type: "delete_board", payload: 1 };
    const result = reducer(initialState, action);
    expect(copyInitialState).toEqual(initialState);
    expect(initialState.boardIds.length - 1).toEqual(result.boardIds.length);
    expect(result.boards[action.payload]).toBeUndefined();
    const boardsColumnsBefore = initialState.columnIds.filter(
      (el) => initialState.columns[el].boardId === action.payload,
    );
    const boardsColumnsAfter = result.columnIds.filter(
      (el) => result.columns[el].boardId === action.payload,
    );
    expect(boardsColumnsBefore.length).toBeGreaterThan(0);
    expect(boardsColumnsAfter).toHaveLength(0);
  });

  // { type: "rename_board"; payload: RenameBoardType }

  test("переименовать доску", () => {
    const action: Action = {
      type: "rename_board",
      payload: { boardId: 1, inputBoardsValue: "new" },
    };
    let boardId = Number(action.payload.boardId);
    const copyInitialState = structuredClone(initialState);
    const result = reducer(initialState, action);
    expect(copyInitialState).toEqual(initialState);
    expect(result.boards[boardId].boardTitle).toBe("new");
    expect(initialState.boardIds.length).toEqual(result.boardIds.length);
  });

  //  payload: { boardId: 1, nextBoardId: 1 },
});

describe("tag actions", () => {
  test("добавить тег", () => {
    const copyInitialState = structuredClone(initialState);
    const action: Action = { type: "add_tag", payload: "new value" };
    const result = reducer(initialState, action);
    expect(copyInitialState).toEqual(initialState);
    expect(initialState.tagIds.length + 1).toEqual(result.tagIds.length);
    expect(result.tags[result.tagIds.length].tagTitle).toBe("new value");
  });

  test("удалить тег", () => {
    const copyInitialState = structuredClone(initialState);
    const action: Action = { type: "delete_tag", payload: 1 };
    const result = reducer(initialState, action);
    expect(copyInitialState).toEqual(initialState);
    expect(result.tags[action.payload]).toBeUndefined();
    expect(initialState.tagIds.length).toEqual(result.tagIds.length + 1);
    expect(result.tagIds).not.contain(action.payload);
  });

  test("назначить тег", () => {
    const copyInitialState = structuredClone(initialState);
    const action: Action = {
      type: "assign_tag",
      payload: { cardId: 1, tagId: 1, tagTitle: "frontend" },
    };
    const result = reducer(initialState, action);
    expect(copyInitialState).toEqual(initialState);
    expect(result.cards[action.payload.cardId].tagIds).toContain(
      action.payload.tagId,
    );
    expect(result.tagIds).toContain(action.payload.tagId);
  });

  test("снять тег", () => {
    const copyInitialState = structuredClone(initialState);
    const action: Action = {
      type: "disassign_tag",
      payload: { cardId: 1, tagId: 1, tagTitle: "frontend" },
    };
    const result = reducer(initialState, action);
    expect(copyInitialState).toEqual(initialState);
    expect(result.cards[action.payload.cardId].tagIds).not.contain(
      action.payload.tagId,
    );
  });
});
