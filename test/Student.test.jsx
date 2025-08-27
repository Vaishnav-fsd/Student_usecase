import { render, screen } from "@testing-library/react";
import Student from "../src/components/Student";
import userEvent from "@testing-library/user-event";

const student = { name: 'Alice', grade: 'A' }

describe('Student component', () => {
    it('renders student name and grade', () => {
        render(<Student student={student} />)
        const info = screen.getByTestId('student-info')
        expect(info).toHaveTextContent('Alice - A')
    })
    it('render button',async () => {
        render(<Student student={student} />)
        expect(screen.getByText("Status:Absent")).toBeInTheDocument()

        const button = screen.getByRole("button", {name :/Mark Attendance/i })

        await userEvent.click(button);

        expect(screen.getByText("Status:Present")).toBeInTheDocument()
    })
})