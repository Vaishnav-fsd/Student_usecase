import { render, screen } from "@testing-library/react"
import Header from "../src/components/Header"
import { describe } from "vitest"

describe('Header component', () => {
    test('renders the Appbar with title', () => {
        render(<Header />)
        const title = screen.getByText(/Student Dashboard/i)
        expect(title).toBeInTheDocument()
    })

})