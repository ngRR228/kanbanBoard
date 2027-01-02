import { test, describe, expect } from "vitest";
import { initialState } from "../InitialState";
import { historyReducer, type HistoryAction } from "./ReducerForHotKeys";
import type { State } from "../Types/ReducerStateType";

const past: State = {
  boards: {
    1: { boardId: 1, boardTitle: "past" },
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
  },
  cardIds: [1, 2, 3, 4],

  tags: {
    1: { tagId: 1, tagTitle: "fronted" },
    2: { tagId: 2, tagTitle: "backend" },
  },
  tagIds: [1, 2],
};

const future: State = {
  boards: {
    1: { boardId: 1, boardTitle: "future" },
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
  },
  cardIds: [1, 2, 3, 4],

  tags: {
    1: { tagId: 1, tagTitle: "fronted" },
    2: { tagId: 2, tagTitle: "backend" },
  },
  tagIds: [1, 2],
};

const historyState = {
  //  past: [past],
  past: [],
  present: initialState,
  future: [future],
};
// ===========

// !!!!!!!!!!!!!!!!
describe("history actions", () => {
  test("отменить действие с прошлым", () => {
    const stateWithPast = {
      past: [past],
      present: initialState,
      future: [future],
    };
    const copyHistoryStateWithPast = structuredClone(stateWithPast);
    const action: HistoryAction = {
      type: "UNDO",
      payload: 1,
    };
    const result = historyReducer(stateWithPast, action);
    expect(copyHistoryStateWithPast).toEqual(stateWithPast);
    expect(stateWithPast.past.length).toEqual(result.past.length + 1);
    expect(stateWithPast.past).toBeDefined();
    expect(result.present).toStrictEqual(
      stateWithPast.past[stateWithPast.past.length - 1],
    );
    expect(stateWithPast.present).toStrictEqual(
      result.future[result.future.length - 1],
    );
    expect(copyHistoryStateWithPast.future.length + 1).toEqual(
      result.future.length,
    );
  });

  test("отменить действие без прошлого", () => {
    const stateWithNoPast = {
      past: [],
      present: initialState,
      future: [future],
    };
    const copyHistoryStateWithNoPast = structuredClone(stateWithNoPast);
    const action: HistoryAction = {
      type: "UNDO",
      payload: 1,
    };
    const result = historyReducer(stateWithNoPast, action);
    expect(copyHistoryStateWithNoPast).toEqual(stateWithNoPast);
    expect(result).toStrictEqual(copyHistoryStateWithNoPast);
    expect(result).toStrictEqual(historyState);
  });

  test("вернуть отмененное действие с будущим", () => {
    const stateWithFuture = {
      past: [past],
      present: initialState,
      future: [future],
    };
    const copyHistoryStateWithFuture = structuredClone(stateWithFuture);
    const action: HistoryAction = {
      type: "REDO",
      payload: 1,
    };
    const result = historyReducer(stateWithFuture, action);

    expect(copyHistoryStateWithFuture).toEqual(stateWithFuture);
    expect(result.past.length).toEqual(stateWithFuture.past.length + 1);
    expect(result.future.length).toEqual(stateWithFuture.future.length - 1);
    expect(result.past[result.past.length - 1]).toStrictEqual(
      stateWithFuture.present,
    );
    expect(result.present).toStrictEqual(
      stateWithFuture.future[stateWithFuture.future.length - 1],
    );
  });

  test("вернуть отмененное действие без будущего", () => {
    const stateWithNoFuture = {
      past: [past],
      present: initialState,
      future: [],
    };
    const copyHistoryStateWithNoFuture = structuredClone(stateWithNoFuture);
    const action: HistoryAction = {
      type: "REDO",
      payload: 1,
    };
    const result = historyReducer(stateWithNoFuture, action);

    expect(copyHistoryStateWithNoFuture).toEqual(stateWithNoFuture);
    expect(result).toStrictEqual(copyHistoryStateWithNoFuture);
  });

  // describe("COPY BOARD", () => {
  //   test("скопировать текущую доску", () => {
  //     let nextBoardId =
  //       historyState.present.boardIds.length > 0
  //         ? Math.max(...historyState.present.boardIds) + 1
  //         : 1;
  //     const copyHistoryState = structuredClone(historyState);
  //     const action: HistoryAction = {
  //       type: "COPY",
  //       payload: { boardId: 1, nextBoardId: nextBoardId },
  //     };
  //     const result = historyReducer(historyState, action);
  //     expect(copyHistoryState).toEqual(historyState);
  //   });
  // });
});

// =================

describe("ROLLBACK", () => {
  test("вернуть действие назад без сохранения c прошлым", () => {
    const stateWithPast = {
      past: [past],
      present: initialState,
      future: [future],
    };
    const copyHistoryState = structuredClone(stateWithPast);
    const action: HistoryAction = {
      type: "ROLLBACK",
    };
    const result = historyReducer(stateWithPast, action);
    expect(copyHistoryState).toEqual(stateWithPast);
    expect(result.future).toStrictEqual(stateWithPast.future);
    expect(stateWithPast.past.length).toEqual(result.past.length + 1);

    expect(result.present).toStrictEqual(
      stateWithPast.past[stateWithPast.past.length - 1],
    );
  });

  test("вернуть действие назад без сохранения без прошлого", () => {
    const stateWithNoPast = {
      past: [],
      present: initialState,
      future: [future],
    };
    const copyHistoryState = structuredClone(stateWithNoPast);
    const action: HistoryAction = {
      type: "ROLLBACK",
    };
    const result = historyReducer(stateWithNoPast, action);
    expect(copyHistoryState).toEqual(stateWithNoPast);
    expect(result.future).toStrictEqual(stateWithNoPast.future);
    expect(stateWithNoPast.past.length).toEqual(result.past.length);

    expect(result.present).toEqual(stateWithNoPast.present);
  });
});
