const request = require('supertest');
const pool = require('../src/db');
const app = require('../src/app');

describe('POST /users', () => {
  beforeAll(async () => {
    // Clean users table before tests
    await pool.query('DELETE FROM users');
  });

  afterAll(async () => {
    // Clean users table and close DB connection
    await pool.query('DELETE FROM users');
    await pool.end();
  });

  it('should create a new user and return 201', async () => {
    const userData = { name: 'Test User', email: 'testuser@example.com' };
    const res = await request(app)
      .post('/users')
      .send(userData)
      .expect(201);

    expect(res.body).toHaveProperty('id');
    expect(res.body.name).toBe(userData.name);
    expect(res.body.email).toBe(userData.email);

    // Verify user exists in DB
    const dbRes = await pool.query('SELECT * FROM users WHERE id = $1', [res.body.id]);
    expect(dbRes.rows.length).toBe(1);
    expect(dbRes.rows[0].name).toBe(userData.name);
    expect(dbRes.rows[0].email).toBe(userData.email);
  });
});
