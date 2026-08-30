import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Btn } from "../Btn";

describe("Btn", () => {
  it("renders a button by default and fires onClick", async () => {
    const onClick = vi.fn();
    render(<Btn onClick={onClick}>Send enquiry</Btn>);
    const button = screen.getByRole("button", { name: "Send enquiry" });
    button.click();
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("renders an anchor when given an href", () => {
    render(
      <Btn href="#contact" variant="primary">
        Start a project
      </Btn>,
    );
    const link = screen.getByRole("link", { name: "Start a project" });
    expect(link).toHaveAttribute("href", "#contact");
  });
});
