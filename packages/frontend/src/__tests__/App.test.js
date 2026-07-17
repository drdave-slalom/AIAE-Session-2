import React, { act } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { rest } from 'msw';
import { setupServer } from 'msw/node';
import App from '../App';

const TODOS = [
  { id: 1, title: 'Buy milk', description: null, completed: false, priority: 'High',   due_date: null,         created_at: '2024-01-01T00:00:00Z' },
  { id: 2, title: 'Walk dog', description: null, completed: false, priority: 'Medium', due_date: '2030-06-01', created_at: '2024-01-02T00:00:00Z' },
];

const server = setupServer(
  rest.get('/api/todos', (req, res, ctx) =>
    res(ctx.status(200), ctx.json(TODOS))
  ),
  rest.post('/api/todos', (req, res, ctx) => {
    const { title } = req.body;
    if (!title || title.trim() === '') {
      return res(ctx.status(400), ctx.json({ error: 'Todo title is required' }));
    }
    return res(
      ctx.status(201),
      ctx.json({
        id:          99,
        title,
        description: null,
        completed:   false,
        priority:    'Medium',
        due_date:    null,
        created_at:  new Date().toISOString(),
      })
    );
  }),
  rest.put('/api/todos/:id', (req, res, ctx) =>
    res(ctx.status(200), ctx.json({ ...req.body, id: parseInt(req.params.id) }))
  ),
  rest.delete('/api/todos/:id', (req, res, ctx) =>
    res(ctx.status(200), ctx.json({ message: 'Todo deleted successfully', id: parseInt(req.params.id) }))
  ),
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe('App Component', () => {
  test('renders the header', async () => {
    await act(async () => { render(<App />); });
    expect(screen.getByText('TODO')).toBeInTheDocument();
  });

  test('loads and displays todos', async () => {
    await act(async () => { render(<App />); });
    await waitFor(() => {
      expect(screen.getByText('Buy milk')).toBeInTheDocument();
      expect(screen.getByText('Walk dog')).toBeInTheDocument();
    });
  });

  test('adds a new todo', async () => {
    const user = userEvent.setup();
    await act(async () => { render(<App />); });
    await waitFor(() => expect(screen.getByText('Buy milk')).toBeInTheDocument());

    const input = screen.getByLabelText(/New task/i);
    await act(async () => { await user.type(input, 'New Task'); });

    const submitButton = screen.getByRole('button', { name: /Add Task/i });
    await act(async () => { await user.click(submitButton); });

    await waitFor(() => expect(screen.getByText('New Task')).toBeInTheDocument());
  });

  test('shows error when API fails', async () => {
    server.use(
      rest.get('/api/todos', (req, res, ctx) => res(ctx.status(500)))
    );
    await act(async () => { render(<App />); });
    await waitFor(() => {
      expect(screen.getByText(/Could not load tasks/i)).toBeInTheDocument();
    });
  });

  test('shows empty state when no todos match filter', async () => {
    server.use(
      rest.get('/api/todos', (req, res, ctx) => res(ctx.status(200), ctx.json([])))
    );
    await act(async () => { render(<App />); });
    await waitFor(() => {
      expect(screen.getByText(/No tasks here/i)).toBeInTheDocument();
    });
  });
});
