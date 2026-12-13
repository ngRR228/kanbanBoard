import type { State } from "./Types/ReducerStateType";

// export const initialState: State = {
//   boards: {
//     1: { boardId: 1, boardTitle: "todo" },
//     2: { boardId: 2, boardTitle: "homework" },
//   },
//   boardIds: [1, 2],

//   columns: {
//     1: { boardId: 1, columnId: 1, columnTitle: "in the q to be done" },
//     2: { boardId: 1, columnId: 2, columnTitle: "in progress" },
//     3: { boardId: 1, columnId: 3, columnTitle: "done" },
//   },
//   columnIds: [1, 2, 3],

//   cards: {
//     1: { columnId: 1, cardId: 1, cardTitle: "router new version" },
//     2: { columnId: 2, cardId: 2, cardTitle: "useReducer" },
//     3: { columnId: 2, cardId: 3, cardTitle: "normalization" },
//     4: { columnId: 1, cardId: 4, cardTitle: "context" },
//   },
//   cardIds: [1, 2, 3, 4],
// };

// export const initialState: State = {
//   boards: {
//     1: { boardId: 1, boardTitle: "todo" },
//     2: { boardId: 2, boardTitle: "homework" },
//     3: { boardId: 3, boardTitle: "work" },
//     4: { boardId: 4, boardTitle: "personal" },
//     5: { boardId: 5, boardTitle: "projects" },
//     6: { boardId: 6, boardTitle: "learning" },
//     7: { boardId: 7, boardTitle: "ideas" },
//   },

//   boardIds: [1, 2, 3, 4, 5, 6, 7],

//   columns: {
//     1: { boardId: 1, columnId: 1, columnTitle: "todo" },
//     2: { boardId: 1, columnId: 2, columnTitle: "in progress" },
//     3: { boardId: 1, columnId: 3, columnTitle: "done" },

//     4: { boardId: 2, columnId: 4, columnTitle: "todo" },
//     5: { boardId: 2, columnId: 5, columnTitle: "in progress" },
//     6: { boardId: 2, columnId: 6, columnTitle: "done" },

//     7: { boardId: 3, columnId: 7, columnTitle: "backlog" },
//     8: { boardId: 3, columnId: 8, columnTitle: "in progress" },
//     9: { boardId: 3, columnId: 9, columnTitle: "review" },

//     10: { boardId: 4, columnId: 10, columnTitle: "ideas" },
//     11: { boardId: 4, columnId: 11, columnTitle: "doing" },
//     12: { boardId: 4, columnId: 12, columnTitle: "done" },

//     13: { boardId: 5, columnId: 13, columnTitle: "planned" },
//     14: { boardId: 5, columnId: 14, columnTitle: "development" },
//     15: { boardId: 5, columnId: 15, columnTitle: "completed" },

//     16: { boardId: 6, columnId: 16, columnTitle: "to learn" },
//     17: { boardId: 6, columnId: 17, columnTitle: "learning" },
//     18: { boardId: 6, columnId: 18, columnTitle: "learned" },

//     19: { boardId: 7, columnId: 19, columnTitle: "new ideas" },
//     20: { boardId: 7, columnId: 20, columnTitle: "considering" },
//     21: { boardId: 7, columnId: 21, columnTitle: "implemented" },
//   },

//   columnIds: [
//     1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
//   ],

//   cards: {
//     1: { columnId: 1, cardId: 1, cardTitle: "router new version" },
//     2: { columnId: 1, cardId: 2, cardTitle: "learn TypeScript" },
//     3: { columnId: 2, cardId: 3, cardTitle: "useReducer" },
//     4: { columnId: 2, cardId: 4, cardTitle: "normalization" },
//     5: { columnId: 3, cardId: 5, cardTitle: "context" },
//     6: { columnId: 3, cardId: 6, cardTitle: "finish Kanban" },

//     7: { columnId: 4, cardId: 7, cardTitle: "SQL homework" },
//     8: { columnId: 4, cardId: 8, cardTitle: "database schema" },
//     9: { columnId: 5, cardId: 9, cardTitle: "JOIN practice" },
//     10: { columnId: 5, cardId: 10, cardTitle: "PostgreSQL views" },
//     11: { columnId: 6, cardId: 11, cardTitle: "finish exercises" },
//     12: { columnId: 6, cardId: 12, cardTitle: "review notes" },

//     13: { columnId: 7, cardId: 13, cardTitle: "API integration" },
//     14: { columnId: 7, cardId: 14, cardTitle: "UI design" },
//     15: { columnId: 8, cardId: 15, cardTitle: "implement auth" },
//     16: { columnId: 8, cardId: 16, cardTitle: "create components" },
//     17: { columnId: 9, cardId: 17, cardTitle: "test API" },
//     18: { columnId: 9, cardId: 18, cardTitle: "code review" },

//     19: { columnId: 10, cardId: 19, cardTitle: "weekend plans" },
//     20: { columnId: 10, cardId: 20, cardTitle: "buy groceries" },
//     21: { columnId: 11, cardId: 21, cardTitle: "clean workspace" },
//     22: { columnId: 11, cardId: 22, cardTitle: "organize files" },
//     23: { columnId: 12, cardId: 23, cardTitle: "read a book" },
//     24: { columnId: 12, cardId: 24, cardTitle: "go running" },

//     25: { columnId: 13, cardId: 25, cardTitle: "fish map MVP" },
//     26: { columnId: 13, cardId: 26, cardTitle: "choose stack" },
//     27: { columnId: 14, cardId: 27, cardTitle: "build map" },
//     28: { columnId: 14, cardId: 28, cardTitle: "connect API" },
//     29: { columnId: 15, cardId: 29, cardTitle: "deploy project" },
//     30: { columnId: 15, cardId: 30, cardTitle: "write README" },

//     31: { columnId: 16, cardId: 31, cardTitle: "JavaScript event loop" },
//     32: { columnId: 16, cardId: 32, cardTitle: "Promise" },
//     33: { columnId: 17, cardId: 33, cardTitle: "async / await" },
//     34: { columnId: 17, cardId: 34, cardTitle: "React hooks" },
//     35: { columnId: 18, cardId: 35, cardTitle: "TypeScript generics" },
//     36: { columnId: 18, cardId: 36, cardTitle: "utility types" },

//     37: { columnId: 19, cardId: 37, cardTitle: "weather app" },
//     38: { columnId: 19, cardId: 38, cardTitle: "habit tracker" },
//     39: { columnId: 20, cardId: 39, cardTitle: "expense tracker" },
//     40: { columnId: 20, cardId: 40, cardTitle: "markdown editor" },
//     41: { columnId: 21, cardId: 41, cardTitle: "portfolio website" },
//     42: { columnId: 21, cardId: 42, cardTitle: "kanban board" },
//   },

//   cardIds: [
//     1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
//     22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40,
//     41, 42,
//   ],
// };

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
