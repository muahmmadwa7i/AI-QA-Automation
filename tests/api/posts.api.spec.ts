import { test, expect } from '@playwright/test';

interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

test.describe('Posts API', () => {
  test('GET /posts returns a list @smoke', async ({ request }) => {
    const res = await request.get('/posts');
    expect(res.status()).toBe(200);

    const posts: Post[] = await res.json();
    expect(posts.length).toBeGreaterThan(0);
    expect(posts[0]).toEqual(
      expect.objectContaining({
        id: expect.any(Number),
        userId: expect.any(Number),
        title: expect.any(String),
        body: expect.any(String),
      }),
    );
  });

  test('GET /posts/1 returns a single post @regression', async ({ request }) => {
    const res = await request.get('/posts/1');
    expect(res.ok()).toBeTruthy();
    const post: Post = await res.json();
    expect(post.id).toBe(1);
  });

  test('POST /posts creates a post @regression', async ({ request }) => {
    const payload = { title: 'QA automation', body: 'Created by Playwright', userId: 1 };
    const res = await request.post('/posts', { data: payload });
    expect(res.status()).toBe(201);
    expect(await res.json()).toMatchObject(payload);
  });

  test('GET unknown post returns 404 @regression', async ({ request }) => {
    const res = await request.get('/posts/999999');
    expect(res.status()).toBe(404);
  });
});
