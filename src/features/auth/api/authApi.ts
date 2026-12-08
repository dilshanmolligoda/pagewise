/**
 * dummyJsonApi.injectEndpoints:
 *   login: POST /auth/login { username, password, expiresInMins }
 *   register: POST /users/add (simulated: DummyJSON does not really save the user)
 *   me: GET /auth/me (Bearer token)
 *
 * Build on: Day 2
 */
export {};
