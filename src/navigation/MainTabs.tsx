/**
 * createBottomTabNavigator<MainTabParamList>(): HomeTab, FavouritesTab, ProfileTab.
 * Feather icons: 'home', 'heart', 'user'. Show the user's name in the header or Profile.
 * 
 */
import { Feather } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { ProfileScreen } from '@/features/settings/screens/ProfileScreen';
import { FavouritesStack } from '@/navigation/FavouritesStack';
import { HomeStack } from '@/navigation/HomeStack';
import { ROUTES } from '@/navigation/routes';
import type { MainTabParamList } from '@/navigation/types';
import { useTheme } from '@/theme/useTheme';

const Tab = createBottomTabNavigator<MainTabParamList>();

export function MainTabs() {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
      }}
    >
      <Tab.Screen
        name={ROUTES.HOME_TAB}
        component={HomeStack}
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => <Feather name="home" size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name={ROUTES.FAVOURITES_TAB}
        component={FavouritesStack}
        options={{
          title: 'Favourites',
          tabBarIcon: ({ color, size }) => <Feather name="heart" size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name={ROUTES.PROFILE_TAB}
        component={ProfileScreen}
        options={{
          title: 'Profile',
          headerShown: true,
          tabBarIcon: ({ color, size }) => <Feather name="user" size={size} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}
