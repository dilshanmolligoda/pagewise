/**
 * AuthUser { id, username, firstName, lastName, email, image }, AuthTokens { accessToken, refreshToken },
 * LoginRequest, LoginResponse (DummyJSON shape), RegisterRequest.
 * 
 */
export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

export type AuthUser = {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  image: string;
};

export type LoginRequest = {
  username: string;
  password: string;
  expiresInMins?: number;
};

/** DummyJSON login returns user fields + tokens in one payload. */
export type LoginResponse = AuthUser & AuthTokens;

export type RegisterRequest = {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  password: string;
};
