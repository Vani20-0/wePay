import React from 'react';
import { SafeAreaView, ScrollView } from 'react-native';
import { Navbar } from './navbar';
import s from 'twrnc';

interface WithNavbarProps {
  children: React.ReactNode;
  activePage: string;
  onNavigate: (pageId: string) => void;
  showNavbar?: boolean;
}

export function WithNavbar({ 
  children, 
  activePage, 
  onNavigate, 
  showNavbar = true 
}: WithNavbarProps) {
  return (
    <SafeAreaView style={s`flex-1 bg-gray-50`}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s`pb-24`}
      >
        {children}
      </ScrollView>
      
      {showNavbar && (
        <Navbar 
          activePage={activePage} 
          onNavigate={onNavigate} 
        />
      )}
    </SafeAreaView>
  );
}