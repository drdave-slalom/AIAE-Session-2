const request = require('supertest');
const { app, db } = require('../src/app');

afterAll(() => {
  if (db) db.close();
});

// Helper: create a todo and assert success
const createTodo = async (overrides = {}) => {
  const payload = { title: 'Test Todo', priority: 'Medium', ...overrides };
  const response = await request(app)
    .post('/api/todos')
    .send(payload)
    .set('Accept', 'application/json');

  expect(response.status).toBe(201);
  expect(response.body).toHaveProperty('id');
  return response.body;
};

describe('API Endpoints', () => {
  describe('GET /', () => {
    it('should return health check', async () => {
      const response = await request(app).get('/');
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('status', 'ok');
    });
  });

  describe('GET /api/todos', () => {
    it('should return an array of todos', async () => {
      const response = await request(app).get('/api/todos');
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });

    it('returned todos should have the expected fields', async () => {
      await createTodo({ title: 'Field check todo' });
      const response = await request(app).get('/api/todos');
      const todo = response.body[0];
      expect(todo).toHaveProperty('id');
      expect(todo).toHaveProperty('title');
      expect(todo).toHaveProperty('description');
      expect(todo).toHaveProperty('completed');
      expect(todo).toHaveProperty('priority');
      expect(todo).toHaveProperty('due_date');
      expect(todo).toHaveProperty('created_at');
    });
  });

  describe('POST /api/todos', () => {
    it('should create a new todo with defaults', async () => {
      const response = await request(app)
        .post('/api/todos')
        .send({ title: 'My Todo' })
        .set('Accept', 'application/json');

      expect(response.status).toBe(201);
      expect(response.body.title).toBe('My Todo');
      expect(response.body.priority).toBe('Medium');
      expect(response.body.completed).toBe(false);
    });

    it('should create a todo with all fields', async () => {
      const payload = {
        title:       'Full Todo',
        description: 'A description',
        priority:    'High',
        due_date:    '2030-12-31',
      };
      const response = await request(app)
        .post('/api/todos')
        .send(payload)
        .set('Accept', 'application/json');

      expect(response.status).toBe(201);
      expect(response.body.title).toBe('Full Todo');
      expect(response.body.description).toBe('A description');
      expect(response.body.priority).toBe('High');
      expect(response.body.due_date).toBe('2030-12-31');
    });

    it('should return 400 if title is missing', async () => {
      const response = await request(app)
        .post('/api/todos')
        .send({})
        .set('Accept', 'application/json');

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error', 'Todo title is required');
    });

    it('should return 400 if title is empty', async () => {
      const response = await request(app)
        .post('/api/todos')
        .send({ title: '   ' })
        .set('Accept', 'application/json');

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error', 'Todo title is required');
    });

    it('should return 400 for an invalid priority', async () => {
      const response = await request(app)
        .post('/api/todos')
        .send({ title: 'Bad priority', priority: 'Urgent' })
        .set('Accept', 'application/json');

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error', 'Priority must be Low, Medium, or High');
    });

    it('should return 400 for an invalid due_date format', async () => {
      const response = await request(app)
        .post('/api/todos')
        .send({ title: 'Bad date', due_date: 'not-a-date' })
        .set('Accept', 'application/json');

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
    });
  });

  describe('PUT /api/todos/:id', () => {
    it('should update a todo', async () => {
      const todo = await createTodo({ title: 'Original Title' });
      const response = await request(app)
        .put(`/api/todos/${todo.id}`)
        .send({ title: 'Updated Title', priority: 'High', completed: true })
        .set('Accept', 'application/json');

      expect(response.status).toBe(200);
      expect(response.body.title).toBe('Updated Title');
      expect(response.body.priority).toBe('High');
      expect(response.body.completed).toBe(true);
    });

    it('should return 404 for unknown id', async () => {
      const response = await request(app)
        .put('/api/todos/999999')
        .send({ title: 'Ghost' })
        .set('Accept', 'application/json');

      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty('error', 'Todo not found');
    });

    it('should return 400 for invalid id', async () => {
      const response = await request(app)
        .put('/api/todos/abc')
        .send({ title: 'Bad id' })
        .set('Accept', 'application/json');

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error', 'Valid todo ID is required');
    });
  });

  describe('DELETE /api/todos/:id', () => {
    it('should delete an existing todo', async () => {
      const todo = await createTodo({ title: 'To Be Deleted' });
      const response = await request(app).delete(`/api/todos/${todo.id}`);

      expect(response.status).toBe(200);
      expect(response.body).toEqual({ message: 'Todo deleted successfully', id: todo.id });
    });

    it('should return 404 when deleting the same todo again', async () => {
      const todo = await createTodo({ title: 'Delete Twice' });
      await request(app).delete(`/api/todos/${todo.id}`);
      const response = await request(app).delete(`/api/todos/${todo.id}`);

      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty('error', 'Todo not found');
    });

    it('should return 404 for unknown id', async () => {
      const response = await request(app).delete('/api/todos/999999');
      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty('error', 'Todo not found');
    });

    it('should return 400 for invalid id', async () => {
      const response = await request(app).delete('/api/todos/abc');
      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error', 'Valid todo ID is required');
    });
  });
});
