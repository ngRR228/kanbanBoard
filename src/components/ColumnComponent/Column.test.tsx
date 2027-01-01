import { expect, test, vi } from "vitest";
import { ColumnComponent } from "./Column";
import { render, screen } from "@testing-library/react";
import { initialState } from "../Shared/InitialState";
import { BoardContext } from "../Shared/Context/BoardContext/BoardContext";
import { ToastContext } from "../Shared/Context/ToastContext/ToastContext";
Element.prototype.scrollTo = vi.fn();
test("display add card btn", () => {
  render(
    <BoardContext.Provider value={{ state: initialState, dispatch: vi.fn() }}>
      <ToastContext.Provider
        value={{ setToastMessage: vi.fn(), toastMessage: "error" }}
      >
        <ColumnComponent columnId={1} filteredCards={[]} searchQuery="" />
      </ToastContext.Provider>
    </BoardContext.Provider>,
  );

  expect(screen.getByText("Add card")).toBeTruthy();
});
