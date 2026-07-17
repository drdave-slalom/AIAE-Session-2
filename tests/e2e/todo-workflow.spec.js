const { test, expect } = require('@playwright/test');
const { TodoPage }     = require('./pages/TodoPage');

// Each test gets its own page; the in-memory backend resets on server restart,
// so individual test isolation is achieved by using unique, timestamped titles.

const unique = (prefix) => `${prefix} ${Date.now()}`;

test.describe('TODO App — critical user journeys', () => {
  let todoPage;

  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);
    await todoPage.goto();
  });

  // Journey 1: Add a task
  test('user can add a new task', async ({ page }) => {
    const title = unique('Buy groceries');

    await todoPage.addTodo(title);

    await expect(page.getByText(title)).toBeVisible();
  });

  // Journey 2: Complete a task
  test('user can mark a task as complete', async ({ page }) => {
    const title = unique('Complete me');
    await todoPage.addTodo(title);

    await todoPage.completeTodo(title);

    // The card text should gain a line-through decoration (strikethrough)
    const taskText = todoPage.todoCard(title).getByText(title);
    await expect(taskText).toHaveCSS('text-decoration-line', 'line-through');
  });

  // Journey 3: Delete a task
  test('user can delete a task', async ({ page }) => {
    const title = unique('Delete me');
    await todoPage.addTodo(title);

    await todoPage.deleteTodo(title);

    await expect(page.getByText(title)).not.toBeVisible();
  });

  // Journey 4: Edit a task
  test('user can edit an existing task', async ({ page }) => {
    const original = unique('Original title');
    const updated  = unique('Updated title');
    await todoPage.addTodo(original);

    await todoPage.editTodo(original, { title: updated });

    await expect(page.getByText(updated)).toBeVisible();
    await expect(page.getByText(original)).not.toBeVisible();
  });

  // Journey 5: Filter by status
  test('Active filter hides completed tasks', async ({ page }) => {
    const active    = unique('Active task');
    const completed = unique('Completed task');

    await todoPage.addTodo(active);
    await todoPage.addTodo(completed);
    await todoPage.completeTodo(completed);

    await todoPage.setStatusFilter('Active');

    await expect(page.getByText(active)).toBeVisible();
    await expect(page.getByText(completed)).not.toBeVisible();
  });

  // Journey 6: Overdue indicator
  test('overdue indicator is shown for past-due incomplete tasks', async ({ page }) => {
    const title = unique('Overdue task');
    await todoPage.addTodo(title, { dueDate: '2000-01-01' });

    // The warning icon should be present inside the card
    const card = todoPage.todoCard(title);
    await expect(card.locator('[data-testid="WarningAmberIcon"]')).toBeVisible();
  });
});
