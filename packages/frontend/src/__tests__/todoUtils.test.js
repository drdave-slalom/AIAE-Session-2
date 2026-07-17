import { sortTodos, filterTodos, isOverdue } from '../utils/todoUtils';

const makeTodo = (overrides = {}) => ({
  id:          1,
  title:       'Test',
  description: null,
  completed:   false,
  priority:    'Medium',
  due_date:    null,
  created_at:  '2024-01-01T00:00:00Z',
  ...overrides,
});

describe('isOverdue', () => {
  test('returns false for completed todos', () => {
    const todo = makeTodo({ completed: true, due_date: '2000-01-01' });
    expect(isOverdue(todo)).toBe(false);
  });

  test('returns false when no due date', () => {
    expect(isOverdue(makeTodo())).toBe(false);
  });

  test('returns true for a past due date on an incomplete todo', () => {
    const todo = makeTodo({ due_date: '2000-06-15' });
    expect(isOverdue(todo)).toBe(true);
  });

  test('returns false for a future due date', () => {
    const todo = makeTodo({ due_date: '2099-12-31' });
    expect(isOverdue(todo)).toBe(false);
  });
});

describe('sortTodos', () => {
  test('puts incomplete todos before completed ones', () => {
    const todos = [
      makeTodo({ id: 1, completed: true,  title: 'Done' }),
      makeTodo({ id: 2, completed: false, title: 'Active' }),
    ];
    const sorted = sortTodos(todos);
    expect(sorted[0].title).toBe('Active');
  });

  test('sorts by priority High > Medium > Low', () => {
    const todos = [
      makeTodo({ id: 1, priority: 'Low' }),
      makeTodo({ id: 2, priority: 'High' }),
      makeTodo({ id: 3, priority: 'Medium' }),
    ];
    const sorted = sortTodos(todos);
    expect(sorted.map((t) => t.priority)).toEqual(['High', 'Medium', 'Low']);
  });

  test('within same priority sorts by due_date ascending', () => {
    const todos = [
      makeTodo({ id: 1, priority: 'High', due_date: '2030-12-01' }),
      makeTodo({ id: 2, priority: 'High', due_date: '2030-01-01' }),
    ];
    const sorted = sortTodos(todos);
    expect(sorted[0].due_date).toBe('2030-01-01');
  });

  test('todos with no due_date come after those with one', () => {
    const todos = [
      makeTodo({ id: 1, priority: 'Medium', due_date: null }),
      makeTodo({ id: 2, priority: 'Medium', due_date: '2030-01-01' }),
    ];
    const sorted = sortTodos(todos);
    expect(sorted[0].due_date).toBe('2030-01-01');
    expect(sorted[1].due_date).toBeNull();
  });
});

describe('filterTodos', () => {
  const todos = [
    makeTodo({ id: 1, completed: false, priority: 'High' }),
    makeTodo({ id: 2, completed: true,  priority: 'Low' }),
    makeTodo({ id: 3, completed: false, priority: 'Medium' }),
  ];

  test('All status filter returns all todos', () => {
    expect(filterTodos(todos, 'All', 'All')).toHaveLength(3);
  });

  test('Active filter returns only incomplete todos', () => {
    const result = filterTodos(todos, 'Active', 'All');
    expect(result.every((t) => !t.completed)).toBe(true);
    expect(result).toHaveLength(2);
  });

  test('Completed filter returns only completed todos', () => {
    const result = filterTodos(todos, 'Completed', 'All');
    expect(result.every((t) => t.completed)).toBe(true);
    expect(result).toHaveLength(1);
  });

  test('priority filter narrows by priority', () => {
    const result = filterTodos(todos, 'All', 'High');
    expect(result).toHaveLength(1);
    expect(result[0].priority).toBe('High');
  });

  test('combined status and priority filter', () => {
    const result = filterTodos(todos, 'Active', 'Medium');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(3);
  });
});
