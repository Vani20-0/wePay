// components/WithNavbar.tsx
import React, { useState, useEffect } from 'react';
import { 
  SafeAreaView, 
  ScrollView, 
  View, 
  useWindowDimensions 
} from 'react-native';
import { Navbar } from './navbar';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation'; // Adjust path as needed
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

// Navigation configuration - define all navbar items and their destinations
const NAV_ITEMS = [
  { 
    id: 'home', 
    label: 'Home',
    icon: 'home-outline',
    activeIcon: 'home',
    screen: 'Home' as keyof RootStackParamList 
  },
  { 
    id: 'stats', 
    label: 'Payments',
    icon: 'cash-multiple',
    activeIcon: 'cash-multiple',
    screen: 'Stats' as keyof RootStackParamList // Create this screen or handle gracefully
  },
  { 
    id: 'cards', 
    label: 'Cards',
    icon: 'wallet-outline',
    activeIcon: 'wallet',
    screen: 'Cards' as keyof RootStackParamList // Create this screen or handle gracefully
  },
  { 
    id: 'settings', 
    label: 'Profile',
    icon: 'account-outline',
    activeIcon: 'account-outline',
    screen: 'Profile' as keyof RootStackParamList 
  },
];

export function WithNavbar({ 
  children, 
  showNavbar = true,
  scrollEnabled = true,
  backgroundColor = 'bg-gray-50',
  customNavbarActions = {}
}: WithNavbarProps) {
  const navigation = useNavigation<NavigationType>();
  const route = useRoute();
  const { width } = useWindowDimensions();
  
  // Get current active page based on route name
  const getActivePage = () => {
    const currentRouteName = route.name;
    
    // Find the nav item that matches the current screen
    const activeItem = NAV_ITEMS.find(item => item.screen === currentRouteName);
    
    // If no direct match, try to map based on screen name
    if (!activeItem) {
      switch (currentRouteName) {
        case 'Home':
          return 'home';
        case 'Profile':
          return 'settings';
        case 'Stats':
          return 'stats';
        case 'Cards':
          return 'cards';
        default:
          return 'home'; // Default to home
      }
    }
    
    return activeItem.id;
  };
  
  const [activePage, setActivePage] = useState(getActivePage());
  
  // Update active page when route changes
  useEffect(() => {
    setActivePage(getActivePage());
  }, [route.name]);
  
  // Handle navbar item press
  const handleNavbarPress = (pageId: string) => {
    // Don't navigate if already on the target page
    if (pageId === activePage) {
      return;
    }
    
    // Check if there's a custom action for this page
    if (customNavbarActions[pageId]) {
      customNavbarActions[pageId]();
      return;
    }
    
    // Find the target screen for this pageId
    const targetItem = NAV_ITEMS.find(item => item.id === pageId);
    
    if (!targetItem) {
      console.warn(`No screen configured for pageId: ${pageId}`);
      return;
    }
    
    // Check if we're already on the target screen
    const targetScreen = targetItem.screen;
    if (route.name === targetScreen) {
      return;
    }
    
    // Navigate to the target screen
    navigation.navigate(targetScreen);
  };
  
  // Prepare navbar items with proper icons
  const getNavItems = () => {
    return NAV_ITEMS.map(item => ({
      ...item,
      isActive: activePage === item.id,
      // Use active icon if active, otherwise regular icon
      displayIcon: activePage === item.id && item.activeIcon ? item.activeIcon : item.icon
    }));
  };
  
  const ContentWrapper = scrollEnabled ? ScrollView : View;
  const contentProps = scrollEnabled ? {
    showsVerticalScrollIndicator: false,
    contentContainerStyle: s`pb-24` // Padding for navbar
  } : { style: s`flex-1` };
  
  return (
    <SafeAreaView style={s`flex-1 ${backgroundColor}`}>
      <ContentWrapper {...contentProps}>
        {children}
      </ContentWrapper>
      
      {showNavbar && (
        <Navbar 
          activePage={activePage}
          onNavigate={handleNavbarPress}
          navItems={getNavItems()}
        />
      )}
    </SafeAreaView>
  );
}