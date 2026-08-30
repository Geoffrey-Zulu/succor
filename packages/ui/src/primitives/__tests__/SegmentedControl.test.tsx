import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SegmentedControl } from "../SegmentedControl";

const TIMINGS = ["Now", "This quarter", "Just exploring"] as const;

describe("SegmentedControl", () => {
  it("marks the current value checked and reports a change", () => {
    const onChange = vi.fn();
    render(
      <SegmentedControl
        name="timing"
        legend="Roughly when?"
        options={TIMINGS}
        value="Now"
        onChange={onChange}
      />,
    );

    expect(screen.getByLabelText("Now")).toBeChecked();
    screen.getByLabelText("This quarter").click();
    expect(onChange).toHaveBeenCalledWith("This quarter");
  });
});
