import type { State } from "./Types/ReducerStateType";

export const initialState: State = {
  boards: {
    1: { boardId: 1, boardTitle: "todo" },
    2: { boardId: 2, boardTitle: "homework" },
  },
  boardIds: [1, 2],

  columns: {
    1: { boardId: 1, columnId: 1, columnTitle: "in the q to be done" },
    2: { boardId: 1, columnId: 2, columnTitle: "in progress" },
    3: { boardId: 1, columnId: 3, columnTitle: "done" },
    4: { boardId: 2, columnId: 4, columnTitle: "meow" },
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
