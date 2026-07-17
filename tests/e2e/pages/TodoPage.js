/**
 * Page Object Model for the TODO app.
 * Encapsulates all selectors and interactions so specs stay readable.
 */
class TodoPage {
  constructor(page) {
    this.page = page;

    // Header
    this.remainingBadge = page.getByText('remaining');

    // Add form
    this.titleInput     = page.getByLabel(/New task/i);
    this.addButton      = page.getByRole('button', { name: /Add Task/i });
    this.descInput      = page.getByLabel(/Description/i).first();
    this.prioritySelect = page.getByLabel(/Priority/i).first();
    this.dueDateInput   = page.getByLabel(/Due date/i).first();

    // Filter chips
    this.filterAll       = page.getByRole('button', { name: 'All' }).first();
    this.filterActive    = page.getByRole('button', { name: 'Active' });
    this.filterCompleted = page.getByRole('button', { name: 'Completed' });

    // Empty state
    this.emptyState = page.getByText(/No tasks here/i);
  }

  async goto() {
    await this.page.goto('/');
    // Wait for the app to finish loading (add form visible)
    await this.titleInput.waitFor({ state: 'visible' });
  }

  async addTodo(title, options = {}) {
    await this.titleInput.click();
    await this.titleInput.fill(title);

    if (options.priority || options.description || options.dueDate) {
      // Expanding the form is triggered by focus; fill additional fields
      if (options.description) {
        await this.descInput.fill(options.description);
      }
      if (options.priority) {
        await this.prioritySelect.selectOption(options.priority);
      }
      if (options.dueDate) {
        await this.dueDateInput.fill(options.dueDate);
      }
    }

    await this.addButton.click();
    // Wait for the new task to appear in the list
    await this.page.getByText(title).waitFor({ state: 'visible' });
  }

  todoCard(title) {
    return this.page.locator('[class*="MuiCard"]').filter({ hasText: title });
  }

  async completeTodo(title) {
    const card     = this.todoCard(title);
    const checkbox = card.getByRole('checkbox');
    await checkbox.click();
  }

  async deleteTodo(title) {
    const card         = this.todoCard(title);
    const deleteButton = card.getByRole('button', { name: /delete/i });
    await deleteButton.click();
    // Confirm in the dialog
    await this.page.getByRole('button', { name: /^Delete$/i }).click();
    // Wait for the card to disappear
    await this.page.getByText(title).waitFor({ state: 'hidden' });
  }

  async editTodo(title, updates = {}) {
    const card       = this.todoCard(title);
    const editButton = card.getByRole('button', { name: /edit/i });
    await editButton.click();

    const dialog = this.page.getByRole('dialog');

    if (updates.title !== undefined) {
      const titleField = dialog.getByLabel('Title');
      await titleField.clear();
      await titleField.fill(updates.title);
    }
    if (updates.priority !== undefined) {
      await dialog.getByLabel('Priority').selectOption(updates.priority);
    }
    if (updates.dueDate !== undefined) {
      await dialog.getByLabel('Due date').fill(updates.dueDate);
    }

    await dialog.getByRole('button', { name: 'Save' }).click();
    await dialog.waitFor({ state: 'hidden' });
  }

  async setStatusFilter(filter) {
    await this.page.getByRole('button', { name: filter }).first().click();
  }

  visibleTodoTitles() {
    return this.page
      .locator('[class*="MuiCard"]')
      .locator('[class*="MuiTypography"]')
      .allTextContents();
  }
}

module.exports = { TodoPage };
