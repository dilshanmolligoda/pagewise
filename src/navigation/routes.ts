/** Route names in one place, so a typo is a type error instead of a silent bug. */
export const ROUTES = {
  // Root
  AUTH: 'Auth',
  MAIN: 'Main',
  // Auth stack
  WELCOME: 'Welcome',
  LOGIN: 'Login',
  REGISTER: 'Register',
  // Bottom tabs
  HOME_TAB: 'HomeTab',
  FAVOURITES_TAB: 'FavouritesTab',
  PROFILE_TAB: 'ProfileTab',
  // Screens inside the tab stacks
  HOME: 'Home',
  FAVOURITES: 'Favourites',
  BOOK_DETAILS: 'BookDetails',
} as const;
