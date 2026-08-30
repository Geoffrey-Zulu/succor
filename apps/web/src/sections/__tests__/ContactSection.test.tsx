import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ContactSection } from "../ContactSection";

describe("ContactSection", () => {
  it("blocks submission and shows an error when the email is invalid", async () => {
    const user = userEvent.setup();
    render(<ContactSection />);

    await user.type(screen.getByLabelText("Your name"), "Jane Banda");
    await user.type(screen.getByLabelText("Email"), "not-an-email");
    await user.click(screen.getByRole("button", { name: "Send enquiry" }));

    expect(await screen.findByText("Enter a valid email")).toBeInTheDocument();
    expect(
      screen.queryByText("Thank you — we will reply within one working day."),
    ).not.toBeInTheDocument();
  });

  it("submits and shows the confirmation note once the form is valid", async () => {
    const user = userEvent.setup();
    render(<ContactSection />);

    await user.type(screen.getByLabelText("Your name"), "Jane Banda");
    await user.type(screen.getByLabelText("Email"), "jane@example.com");
    await user.click(screen.getByRole("button", { name: "Send enquiry" }));

    expect(
      await screen.findByText(
        "Thank you — we will reply within one working day.",
      ),
    ).toBeInTheDocument();
  });
});
