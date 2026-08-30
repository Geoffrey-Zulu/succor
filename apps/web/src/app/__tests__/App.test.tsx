import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { App } from "../App";

describe("App", () => {
  it("renders the primary nav, hero and every enabled section", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { level: 1, name: /Technology that/ }),
    ).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Primary" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Nine disciplines/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Tell us what is not working/ }),
    ).toBeInTheDocument();
  });
});
