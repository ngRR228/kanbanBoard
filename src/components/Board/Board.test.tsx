import { expect, test, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import "@testing-library/jest-dom/vitest";
import Board from "./Board";
import { ToastContext } from "../Shared/Context/ToastContext/ToastContext";
import BoardProvider from "../Shared/Context/BoardContext/BoardContext";

vi.mock("../../fakeBackend/app", () => ({
  fakeRequest: vi.fn().mockResolvedValue(undefined),
}));

test("добавляет карточку, переносит её и отменяет перенос", async () => {
  HTMLElement.prototype.scrollTo = vi.fn();

  render(
    <MemoryRouter initialEntries={["/boards/1"]}>
      <ToastContext.Provider
        value={{ toastMessage: "error", setToastMessage: vi.fn() }}
      >
        <BoardProvider>
          <Routes>
            <Route path="/boards/:boardId" element={<Board />} />
          </Routes>
        </BoardProvider>
      </ToastContext.Provider>
    </MemoryRouter>,
  );
  const buttons = screen.getAllByRole("button", { name: "Add card" });

  const firstColumn = buttons[0].closest("div")!;
  const secondColumn = buttons[1].closest("div")!;

  fireEvent.click(buttons[0]);

  const card = await within(firstColumn).findByText("new");
  expect(card).toBeInTheDocument();

  let cardId = "";

  const dataTransfer = {
    setData: (_key: string, value: string) => {
      cardId = value;
    },
    getData: () => cardId,
  };
  fireEvent.dragStart(card.closest("li")!, { dataTransfer });
  fireEvent.dragOver(secondColumn, { dataTransfer });
  fireEvent.drop(secondColumn, { dataTransfer });

  expect(await within(secondColumn).findByText("new")).toBeInTheDocument();
  expect(within(firstColumn).queryByText("new")).not.toBeInTheDocument();

  // Нажимаем Undo
  fireEvent.keyDown(window, { key: "z", metaKey: true });

  expect(await within(firstColumn).findByText("new")).toBeInTheDocument();
  expect(within(secondColumn).queryByText("new")).not.toBeInTheDocument();
});
