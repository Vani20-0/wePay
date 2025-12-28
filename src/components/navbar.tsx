// components/navbar.tsx
import React from 'react';
import { View, TouchableOpacity, Text, useWindowDimensions } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/MaterialIcons'; // or use MaterialCommunityIcons
import s from 'twrnc';

interface NavItem {
  id: string;
  label: string;
  icon: string;
  activeIcon?: string;
  screen: string;
  isActive: boolean;
  displayIcon: string;
}

interface NavbarProps {
  activePage: string;
  onNavigate: (pageId: string) => void;
  navItems: NavItem[];
  onScanPress?: () => void;
}

export function Navbar({ activePage, onNavigate, navItems, onScanPress }: NavbarProps) {
  const { width } = useWindowDimensions();
  
  return (
    <View 
   style={[
    s`absolute bottom-2`, 
    { 
      left: '50%',
      transform: [{ translateX: -Math.min(width - 16, 500) / 2 }],
      width: Math.min(width - 16, 500) 
    }
  ]}
>
      <View style={s`px-2`}>
        <View style={s`bg-white/90 rounded-3xl shadow-2xl border border-white/60 px-4 py-2`}>
          <View style={s`flex-row justify-around items-center`}>
            {navItems.slice(0, 2).map((item) => ( // First 2 items (Home, Stats)
              <TouchableOpacity
                key={item.id}
                onPress={() => onNavigate(item.id)}
                style={s`items-center gap-1`}
                activeOpacity={0.7}
              >
                <View 
                  style={[
                    s`w-12 h-12 rounded-2xl items-center justify-center`,
                    item.isActive && s`bg-[#17B897] shadow-lg`
                  ]}
                >
                  <Icon
                    name={item.displayIcon}
                    size={24}
                    color={item.isActive ? '#FFFFFF' : '#666666'}
                  />
                </View>
                <Text style={[
                  s`text-xs`,
                  item.isActive ? s`text-black-500 font-semibold` : s`text-gray-600 opacity-60`
                ]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}

            {/* Scan/Pay Button in Middle */}
            <View style={s`relative -top-6`}>
              <TouchableOpacity
                onPress={onScanPress || (() => console.log('Scan pressed'))}
                style={s`items-center`}
                activeOpacity={0.8}
              >
                <View style={s`w-16 h-16 bg-[#17B897] to-cyan-400 rounded-full items-center justify-center shadow-2xl shadow-blue-500/50`}>
                  <Ionicons name="qr-code-scanner" size={32} color="white" />
                </View>
                <Text style={s`text-xs text-gray-600 mt-1`}>Scan</Text>
              </TouchableOpacity>
            </View>

            {navItems.slice(2).map((item) => ( // Last 2 items (Cards, Profile)
              <TouchableOpacity
                key={item.id}
                onPress={() => onNavigate(item.id)}
                style={s`items-center gap-1`}
                activeOpacity={0.7}
              >
                <View 
                  style={[
                    s`w-12 h-12 rounded-2xl items-center justify-center`,
                    item.isActive && s`bg-[#17B897] shadow-lg`
                  ]}
                >
                  <Icon
                    name={item.displayIcon}
                    size={24}
                    color={item.isActive ? '#FFFFFF' : '#666666'}
                  />
                </View>
                <Text style={[
                  s`text-xs`,
                  item.isActive ? s`text-black-500 font-semibold` : s`text-gray-600 opacity-60`
                ]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}