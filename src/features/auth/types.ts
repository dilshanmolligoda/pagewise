/**
 * AuthUser { id, username, firstName, lastName, email, image }, AuthTokens { accessToken, refreshToken },
 * LoginRequest, LoginResponse (DummyJSON shape), RegisterRequest.
 *
 * Build on: Day 2
 */
export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};
