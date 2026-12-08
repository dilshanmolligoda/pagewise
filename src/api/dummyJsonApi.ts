/**
 * RTK Query API slice for DummyJSON (auth). reducerPath: 'dummyJsonApi'.
 * prepareHeaders reads the token from state.auth and sets 'Authorization: Bearer <token>'.
 * endpoints: () => ({}): the auth feature injects login / register / me.
 * Two API slices because there are two base URLs (one slice per base URL).
 *
 * Build on: Day 2
 */
export {};
