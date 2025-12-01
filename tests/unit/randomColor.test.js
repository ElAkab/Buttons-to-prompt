import { describe, it, expect } from "vitest";
import { newColor } from "../../src/composables/randomColor.js";

describe("newColor", () => {
	it("should return a string containing a valid color and style", () => {
		const result = newColor([]);
		expect(typeof result).toBe("string");

		const colors = [
			"btn-neutral",
			"btn-primary",
			"btn-secondary",
			"btn-accent",
			"btn-info",
			"btn-success",
			"btn-warning",
			"btn-error",
		];

		const styles = [
			"btn-outline",
			"btn-dash",
			"btn-soft",
			"btn-ghost",
			"btn-link",
		];

		const [color, style] = result.split(" ");
		expect(colors).toContain(color);
		expect(styles).toContain(style);
	});

	it("should avoid reusing colors/styles from existing buttons if possible", () => {
		const existingButtons = [
			{ color: "btn-primary btn-soft" },
			{ color: "btn-warning btn-outline" },
		];

		const result = newColor(existingButtons);
		const [color, style] = result.split(" ");

		expect(color).not.toBe("btn-primary");
		expect(color).not.toBe("btn-warning");
		expect(style).not.toBe("btn-soft");
		expect(style).not.toBe("btn-outline");
	});
});
