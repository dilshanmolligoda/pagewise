import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { ROUTES } from './routes';

/**
 * Typed params for every navigator.
 *
 * Tree:
 *   RootStack
 *   ├── Auth  → AuthStack  (Welcome, Login, Register)   shown when signed out
 *   └── Main  → MainTabs                                 shown when signed in
 *        ├── HomeTab       → HomeStack       (Home → BookDetails)
 *        ├── FavouritesTab → FavouritesStack (Favourites → BookDetails)
 *        └── ProfileTab    → Profile
 */

/** Details receives only an ID and loads its own data, which is what makes deep links work. */
export type BookDetailsParams = { workId: string };

export type AuthStackParamList = {
  [ROUTES.WELCOME]: undefined;
  [ROUTES.LOGIN]: { registeredUsername?: string } | undefined;
  [ROUTES.REGISTER]: undefined;
};

export type HomeStackParamList = {
  [ROUTES.HOME]: undefined;
  [ROUTES.BOOK_DETAILS]: BookDetailsParams;
};

export type FavouritesStackParamList = {
  [ROUTES.FAVOURITES]: undefined;
  [ROUTES.BOOK_DETAILS]: BookDetailsParams;
};

export type MainTabParamList = {
  [ROUTES.HOME_TAB]: NavigatorScreenParams<HomeStackParamList>;
  [ROUTES.FAVOURITES_TAB]: NavigatorScreenParams<FavouritesStackParamList>;
  [ROUTES.PROFILE_TAB]: undefined;
};

export type RootStackParamList = {
  [ROUTES.AUTH]: NavigatorScreenParams<AuthStackParamList>;
  [ROUTES.MAIN]: NavigatorScreenParams<MainTabParamList>;
};

// ---- Screen prop helpers
export type AuthScreenProps<T extends keyof AuthStackParamList> = NativeStackScreenProps<
  AuthStackParamList,
  T
>;

export type HomeStackScreenProps<T extends keyof HomeStackParamList> = NativeStackScreenProps<
  HomeStackParamList,
  T
>;

export type FavouritesStackScreenProps<T extends keyof FavouritesStackParamList> =
  NativeStackScreenProps<FavouritesStackParamList, T>;

export type MainTabScreenProps<T extends keyof MainTabParamList> = BottomTabScreenProps<
  MainTabParamList,
  T
>;

/** BookDetails lives in two stacks with identical params; either props type works for it. */
export type BookDetailsScreenProps = HomeStackScreenProps<typeof ROUTES.BOOK_DETAILS>;
