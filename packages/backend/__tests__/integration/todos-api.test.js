const request = require('supertest');
const { app, db } = require('../../src/app');

afterAll(() => {
  if (db) db.close();
});

const createTodo = async (overrides = {}) => {
  const res = await request(app)
    .post('/api/todos')
    .send({ title: 'Integration Todo', priority: 'Medium', ...overrides })
    .set('Accept', 'application/json');
  expect(res.status).toBe(201);
  return res.body;
};

describe('Todos API Integration', () => {
  describe('Full CRUD lifecycle', () => {
    it('creates, reads, updates, and deletes a todo', async () => {
      const created = await createTodo({ title: 'Lifecycle Todo', priority: 'High', due_date: '2030-01-01' });
      expect(created.title).toBe('Lifecycle Todo');

      const listRes = await request(app).get('/api/todos');
      expect(listRes.status).toBe(200);
      const found = listRes.body.find((t) => t.id === created.id);
      expect(found).toBeDefined();

      const updateRes = await request(app)
        .put('/api/todos/' + created.id)
        .send({ ...created, title: 'Updated Lifecycle', completed: true });
      expect(updateRes.status).toBe(200);
      expect(updateRes.body.title).toBe('Updated Lifecycle');
      expect(updateRes.body.completed).toBe(true);

      const deleteRes = await request(app).delete('/api/todos/' + created.id);
      expect(deleteRes.status).toBe(200);

      const afterDelete = await request(app).get('/api/todos');
      const stillThere = afterDelete.body.find((t) => t.id === created.id);
      expect(stillThere).toBeUndefined();
    });
  });

  describe('Sorting', () => {
    it('returns High priority todos before Low priority todos', async () => {
      await createTodo({ title: 'Low Task',  priority: 'Low' });
      await createTodo({ title: 'High Task', priority: 'High' });

      const res = await request(app).get('/api/todos');
      const incomplete = res.body.filter((t) => t.completed === false);
      const highIdx    = incomplete.findIndex((t) => t.title === 'High Task');
      const lowIdx     = incomplete.findIndex((t) => t.title === 'Low Task');

      expect(highIdx).toBeLessThan(lowIdx);
    });
  });

  describe('Validation', () => {
    it('rejects a todo with missing title', async () => {
      const res = await request(app).post('/api/todos').send({ priority: 'High' });
      expect(res.status).toBe(400);
    });

    it('rejects an invalid priority', async () => {
      const res = await request(app).post('/api/todos').send({ title: 'X', priority: 'ASAP' });
      expect(res.status).toBe(400);
    });

    it('rejects a malformed due_date', async () => {
      const res = await request(app).post('/api/todos').send({ title: 'X', due_date: 'tomorrow' });
      expect(res.status).toBe(400);
    });
  });
});
