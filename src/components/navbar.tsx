import React from 'react';
import { View, TouchableOpacity, Text, useWindowDimensions } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/MaterialIcons';
import Svg, { Path } from 'react-native-svg';

import s from 'twrnc';

const NAV_HEIGHT = 80;
const BUTTON_SIZE = 64; // Size of the scan button
const CUTOUT_RADIUS = BUTTON_SIZE / 2 + 4 ; 
const BUTTON_OFFSET = BUTTON_SIZE / 2 + 4; 

export function Navbar({ activePage, onNavigate, navItems, onScanPress }) {
  const { width } = useWindowDimensions();
  const navWidth = Math.min(width - 16, 500);
  const centerX = navWidth / 2;

  return (
    <View
      style={[
        s`absolute bottom-2`,
        {
          left: '50%',
          transform: [{ translateX: -navWidth / 2 }],
          width: navWidth,
        },
      ]}
    >
      {/* SVG NAV BACKGROUND WITH CUTOUT */}
      <View style={{ height: NAV_HEIGHT }}>
        <Svg width={navWidth} height={NAV_HEIGHT}>
          <Path
            fill="rgba(255,255,255,0.92)"
            d={`
              M0 24
              Q0 0 24 0
              H${centerX - CUTOUT_RADIUS}
              A${CUTOUT_RADIUS} ${CUTOUT_RADIUS} 0 0 0 ${centerX + CUTOUT_RADIUS} 0
              H${navWidth - 24}
              Q${navWidth} 0 ${navWidth} 24
              V${NAV_HEIGHT - 24}
              Q${navWidth} ${NAV_HEIGHT} ${navWidth - 24} ${NAV_HEIGHT}
              H24
              Q0 ${NAV_HEIGHT} 0 ${NAV_HEIGHT - 24}
              Z
            `}
          />
        </Svg>

        {/* NAV ITEMS */}
        <View style={s`absolute inset-0 flex-row justify-around items-center px-6`}>
          {navItems.slice(0, 2).map((item) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => onNavigate(item.id)}
              style={s`items-center gap-1`}
            >
              <Icon
                name={item.displayIcon}
                size={24}
                color={item.isActive ? '#17B897' : '#666'}
              />
              <Text style={s`text-xs text-gray-600`}>
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}

          {/* Spacer for cutout */}
          <View style={{ width: CUTOUT_RADIUS * 2 + 16 }} />

          {navItems.slice(2).map((item) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => onNavigate(item.id)}
              style={s`items-center gap-1`}
            >
              <Icon
                name={item.displayIcon}
                size={24}
                color={item.isActive ? '#17B897' : '#666'}
              />
              <Text style={s`text-xs text-gray-600`}>
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* FLOATING SCAN BUTTON */}
      <View 
        style={[
          s`absolute left-1/2`,
          { top: -BUTTON_OFFSET }
        ]} 
        pointerEvents="box-none"
      >
        <TouchableOpacity
          onPress={onScanPress}
          activeOpacity={0.85}
          style={[
            s`bg-[#17B897] items-center justify-center shadow-2xl`,
            { 
              width: BUTTON_SIZE,
              height: BUTTON_SIZE,
              borderRadius: BUTTON_SIZE / 2,
              transform: [{ translateX: -BUTTON_SIZE / 2 }]
            },
          ]}
        >
          <Ionicons name="qr-code-scanner" size={32} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );
}