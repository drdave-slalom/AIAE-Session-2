# Functional Requirements

## TODO App Core Features

### Task Management

1. **Add a Task** — The user can create a new task by entering a title and submitting the form.
2. **Edit a Task** — The user can edit the title, description, or due date of an existing task inline.
3. **Delete a Task** — The user can delete a task permanently with a confirmation prompt.
4. **Complete a Task** — The user can mark a task as complete or incomplete using a checkbox.

### Task Details

5. **Due Date** — The user can optionally assign a due date to a task.
6. **Priority Level** — The user can assign a priority (Low, Medium, High) to each task.
7. **Description** — The user can add an optional free-text description to a task.

### Filtering & Sorting

8. **Filter by Status** — The user can filter tasks to show All, Active, or Completed tasks.
9. **Filter by Priority** — The user can filter tasks by priority level (Low, Medium, High).
10. **Sort Tasks** — Tasks are sorted by default with the following order:
    - Incomplete tasks appear before completed tasks.
    - Within incomplete tasks, High priority tasks appear first, then Medium, then Low.
    - Tasks with the same priority are sorted by due date (soonest first).
    - Tasks with no due date appear last within their priority group.

### Persistence

11. **Persist Tasks** — Tasks are saved so that they survive a page refresh (stored in the backend database or localStorage).

### User Feedback

12. **Overdue Indicator** — Tasks whose due date has passed and are not yet complete are visually highlighted as overdue.
13. **Empty State** — When no tasks exist (or no tasks match the current filter), a friendly message is displayed.
14. **Task Count** — The UI displays the number of remaining incomplete tasks.
