const { test, expect } = require('@playwright/test');

test.describe('CyberLearn flow', () => {
  test('User can load home, get questions, create session (via API) and submit answers', async ({ page, request }) => {
    // Step 1: login to obtain JWT via API
    const login = await request.post('http://localhost:8000/api/auth/login/', {
      data: { username: 'tester', password: 'testpass' }
    });
    expect(login.ok()).toBeTruthy();
    const tokens = await login.json();
    const token = tokens.access;

    // Step 2: create a session via API
    const create = await request.post('http://localhost:8000/api/quiz/sessions', {
      data: { category: 'entreprise', level: 'debutant' },
      headers: { Authorization: `Bearer ${token}` }
    });
    expect(create.ok()).toBeTruthy();
    const session = await create.json();

    // Step 3: fetch questions list and map by id
    const qres = await request.get('http://localhost:8000/api/questions');
    expect(qres.ok()).toBeTruthy();
    const allq = await qres.json();
    const map = {};
    for(const q of allq) map[q.id] = q;

    // build answers: pick 0 for each
    const answers = session.question_ids.map(id => ({ qId: id, selected: 0 }));
    const submit = await request.post(`http://localhost:8000/api/quiz/sessions/${session.id}/submit`, {
      data: { answers }, headers: { Authorization: `Bearer ${token}` }
    });
    expect(submit.ok()).toBeTruthy();
    const result = await submit.json();
    expect(result).toHaveProperty('score');
  });
});
