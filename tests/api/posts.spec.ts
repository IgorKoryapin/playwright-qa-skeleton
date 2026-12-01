import { test, expect } from '../../fixtures/api';

interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

test.describe('Posts API', () => {
  test('returns a post by id', async ({ api }) => {
    const { status, body } = await api.get<Post>('/posts/1');

    expect(status).toBe(200);
    expect(body).toMatchObject({
      id: 1,
      userId: expect.any(Number),
      title: expect.any(String),
    });
  });

  test('rejects a malformed id with 404', async ({ api }) => {
    const { status } = await api.get<unknown>('/posts/999999');
    expect(status).toBe(404);
  });

  test('returns a collection with a stable shape', async ({ api }) => {
    // `_limit` keeps the response small and the check stable against
    // data changes on the public endpoint.
    const { status, body } = await api.get<Post[]>('/posts?_limit=10');

    expect(status).toBe(200);
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
    expect(body[0]).toHaveProperty('title');
  });

  test('creates a resource and echoes it back', async ({ api }) => {
    const payload = { title: 'qa-skeleton', body: 'contract check', userId: 1 };
    const { status, body } = await api.post<Post>('/posts', payload);

    expect(status).toBe(201);
    expect(body.title).toBe(payload.title);
  });
});
