import React from 'react';
import { View, TouchableOpacity, Text, Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import tw from 'twrnc';

const navItems = [
  { icon: 'home-outline', activeIcon: 'home', label: 'Home', id: 'home' },
  { icon: 'chart-bar', label: 'Stats', id: 'stats' },
  { icon: 'wallet-outline', activeIcon: 'wallet', label: 'Cards', id: 'cards' },
  { icon: 'account-outline', activeIcon: 'cog', label: 'Profile', id: 'settings' },
];

interface NavbarProps {
  activePage: string;
  onNavigate: (pageId: string) => void;
}

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const { width } = Dimensions.get('window');
  
  return (
    <View 
      style={[
        tw`absolute bottom-2 left-1/2`, 
        { 
          transform: [{ translateX: -width/2 }],
          width: Math.min(width - 0, 500) 
        }
      ]}
    >
      <View style={tw`px-2`}>
        <View style={tw`bg-white/80 rounded-3xl shadow-2xl border border-white/50 px-4 py-2`}>
          <View style={tw`flex-row justify-around items-center`}>
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              const iconName = isActive && item.activeIcon ? item.activeIcon : item.icon;
              
              return (
                <TouchableOpacity
                  key={item.id}
                  onPress={() => onNavigate(item.id)}
                  style={tw`items-center gap-1`}
                  activeOpacity={0}
                >
                  <View 
                    style={[
                      tw`w-12 h-12 rounded-2xl items-center justify-center`,
                      isActive && tw`bg-[#17B897] shadow-lg`
                    ]}
                  >
                    <Icon
                      name={iconName}
                      size={24}
                      color={isActive ? '#FFFFFF' : '#666666'}
                    />
                  </View>
                  <Text style={[
                    tw`text-xs`,
                    isActive ? tw`text-black-500 font-semibold` : tw`text-gray-600 opacity-60`
                  ]}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </View>
    </View>
  );
}