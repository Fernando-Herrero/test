import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Hello from "./Hello";

describe("Hello component", () => {
	it("muestra el nombre recibido por props", () => {
		render(<Hello />);

		expect(screen.getByText("Hola Javi")).toBeInTheDocument();
	});
});
