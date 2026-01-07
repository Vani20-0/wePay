import React, { useState, useEffect, useRef } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Animated,
  Pressable,
} from 'react-native';
import { Navbar } from './navbar';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../pages/MainStack';
import s from 'twrnc';

interface WithNavbarProps {
  children: React.ReactNode;
  showNavbar?: boolean;
  scrollEnabled?: boolean;
  backgroundColor?: string;
  customNavbarActions?: {
    [key: string]: () => void;
  };
}

type NavigationType = NativeStackNavigationProp<RootStackParamList>;

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: 'home-outline', activeIcon: 'home', screen: 'Home' as keyof RootStackParamList },
  { id: 'stats', label: 'Statement', icon: 'cash-multiple', activeIcon: 'cash-multiple', screen: 'Statement' as keyof RootStackParamList },
  { id: 'cards', label: 'Cards', icon: 'wallet-outline', activeIcon: 'wallet', screen: 'Cards' as keyof RootStackParamList },
  { id: 'settings', label: 'Profile', icon: 'account-outline', activeIcon: 'account-outline', screen: 'Profile' as keyof RootStackParamList },
];

export function WithNavbar({
  children,
  showNavbar = true,
  scrollEnabled = true,
  backgroundColor = 'bg-gray-50',
  customNavbarActions = {},
}: WithNavbarProps) {
  const navigation = useNavigation<NavigationType>();
  const route = useRoute();

  const getActivePage = () => {
    const match = NAV_ITEMS.find(i => i.screen === route.name);
    if (match) return match.id;

    switch (route.name) {
      case 'Profile': return 'settings';
      case 'Stats': return 'stats';
      case 'Cards': return 'cards';
      default: return 'home';
    }
  };

  const [activePage, setActivePage] = useState(getActivePage());

  useEffect(() => {
    setActivePage(getActivePage());
  }, [route.name]);

  const handleNavbarPress = (pageId: string) => {
    if (pageId === activePage) return;
    if (customNavbarActions[pageId]) {
      customNavbarActions[pageId]();
      return;
    }
    const target = NAV_ITEMS.find(i => i.id === pageId);
    if (!target) return;
    if (route.name !== target.screen) navigation.navigate(target.screen);
  };

  const getNavItems = () =>
    NAV_ITEMS.map(item => ({
      ...item,
      isActive: activePage === item.id,
      displayIcon: activePage === item.id ? item.activeIcon : item.icon,
    }));

  /* ---------------- Floating Navbar Logic ---------------- */
  const [navbarVisible, setNavbarVisible] = useState(true);
  const hideTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navbarAnim = useRef(new Animated.Value(1)).current;

  const firstTouch = useRef(true);

  useEffect(() => {
    Animated.timing(navbarAnim, {
      toValue: navbarVisible ? 1 : 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  }, [navbarVisible]);

  const handleTouchStart = () => {
    if (hideTimeout.current) clearTimeout(hideTimeout.current);

    if (firstTouch.current) firstTouch.current = false;

    setNavbarVisible(true);

    hideTimeout.current = setTimeout(() => {
      setNavbarVisible(false);
    }, 2800); // hide after 2.8s
  };

  const ContentWrapper = scrollEnabled ? ScrollView : View;
  const contentProps = scrollEnabled
    ? { showsVerticalScrollIndicator: false, contentContainerStyle: s`pb-28` }
    : { style: s`flex-1` };

  return (
    <SafeAreaView style={s`flex-1 ${backgroundColor}`}>
      {/* Detect touches anywhere */}
      <Pressable style={s`flex-1`} onPress={handleTouchStart}>
        <ContentWrapper {...contentProps}>{children}</ContentWrapper>
      </Pressable>

      {showNavbar && (
        <Animated.View
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            opacity: navbarAnim,
            transform: [
              {
                translateY: navbarAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [80, 0],
                }),
              },
            ],
          }}
        >
          <Navbar
            activePage={activePage}
            onNavigate={handleNavbarPress}
            navItems={getNavItems()}
          />
        </Animated.View>
      )}
    </SafeAreaView>
  );
}
