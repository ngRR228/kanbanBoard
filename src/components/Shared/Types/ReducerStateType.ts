import type { HistoryStateType } from "../ReducerForHotKeys/ReducerForHotKeys";

export interface BoardsType {
  boardId: number;
  boardTitle: string;
}

export interface ColumnsType {
  boardId: number;
  columnId: number;
  columnTitle: string;
}

export interface CardsType {
  columnId: number;
  cardId: number;
  cardTitle: string;
  tags: Record<number, TagsType>;
  tagIds: number[];
}

export type TagsType = {
  tagId: number;
  tagTitle: string;
};

export interface State {
  boards: Record<number, BoardsType>;
  boardIds: number[];

  columns: Record<number, ColumnsType>;
  columnIds: number[];

  cards: Record<number, CardsType>;
  cardIds: number[];

  tags: Record<number, TagsType>;
  tagIds: number[];
}
type RenameBoardType = {
  boardId: string | number;
  inputBoardsValue: string;
};

type RenameColumnType = {
  columnId: number;
  inputColumnValue: string;
};
type RenameCardType = {
  cardId: number;
  inputCardValue: string;
};
type DragCardType = {
  cardId: number;
  columnId: number;
};
export type CopyBoardType = {
  boardId: string | number;
  nextBoardId: number;
};
type AssignTagType = {
  cardId: number;
  tagId: number;
  tagTitle: string;
};

type DisassignTagType = {
  cardId: number;
  tagId: number;
  tagTitle: string;
};

export type Action =
  | { type: "delete_column"; payload: number }
  | { type: "delete_card"; payload: number }
  | { type: "delete_board"; payload: number }
  | { type: "add_card"; payload: number }
  | { type: "add_10k_cards"; payload: number }
  | { type: "add_column"; payload: number }
  | { type: "add_board"; payload: number }
  | { type: "rename_board"; payload: RenameBoardType }
  | { type: "rename_column"; payload: RenameColumnType }
  | { type: "rename_card"; payload: RenameCardType }
  | { type: "drag_card"; payload: DragCardType }
  | { type: "add_tag"; payload: string }
  | { type: "delete_tag"; payload: number }
  | { type: "assign_tag"; payload: AssignTagType }
  | { type: "disassign_tag"; payload: DisassignTagType }
  | { type: "UNDO"; payload: number }
  | { type: "REDO"; payload: number }
  | { type: "COPY"; payload: CopyBoardType }
  | { type: "ROLLBACK" };
//| { type: "SYNC"; payload: HistoryStateType };
