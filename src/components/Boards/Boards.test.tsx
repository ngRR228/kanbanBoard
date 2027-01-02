import { expect, test } from "vitest";
import Boards from "./Boards";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import BoardProvider from "../Shared/Context/BoardContext/BoardContext";
import { MemoryRouter, Route, Routes } from "react-router";
import { userEvent } from "@testing-library/user-event";
import Board from "../Board/Board";

test("add boards is working", async () => {
  render(
    <MemoryRouter initialEntries={["/boards"]}>
      <BoardProvider>
        <Routes>
          <Route path="/boards" element={<Boards />} />
          <Route path="/boards/2" element={<Board />} />
        </Routes>
      </BoardProvider>
    </MemoryRouter>,
  );

  const buttonAddBoard = await screen.findByRole("button", {
    name: "add new board",
  });
  expect(buttonAddBoard).toBeInTheDocument();
  await userEvent.click(buttonAddBoard);
  expect(screen.getByText("new board")).toBeInTheDocument();

  const buttonsDeleteBoard = await screen.findAllByRole("button", {
    name: "delete",
  });
  expect(buttonsDeleteBoard).toHaveLength(3);

  await userEvent.click(buttonsDeleteBoard[2]);
  expect(screen.queryByText("new board")).not.toBeInTheDocument();
  expect(screen.getByText("todo")).toBeInTheDocument();
  expect(screen.getByText("homework")).toBeInTheDocument();

  const buttonsNavigateToBoard = await screen.findAllByRole("link", {
    name: "click",
  });
  expect(buttonsNavigateToBoard).toHaveLength(2);
  await userEvent.click(buttonsNavigateToBoard[1]);
  expect(buttonsNavigateToBoard[1]).toHaveAttribute("href", "/boards/2");
});
