// Mock data for development
import EncryptedStorage from 'react-native-encrypted-storage';
import {getUserProfile, } from '../utils/apicall';
const mockUserData = {
  name: "Priyanka Ghimire",
  email: "hello123@gmail.com",
  stats: {
    transactions: 156,
    received: 2100,
    sent: 5600
  },
  accountInfo: {
    phoneNumber: "+1 234-567-8900",
    verified: true
  },
  kycVerified: false
};

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// API Service - Use this structure for real APIs later
export const apiService = {
  // Mock API methods for now
  async getUProfile() {
      try {
        const accessToken = await EncryptedStorage.getItem('accessToken');
        console.log(accessToken)
        if (!accessToken) {
      throw new Error('Auth token not found');
    }
  
    const response = await getUserProfile(accessToken);
   console.log(response)
   return response
      } catch (error) {
        console.log('API error:', error);
      }
    },

  async updateUserProfile(profileData: any) {
    await delay(500);
    console.log("Profile updated:", profileData);
    return {
      success: true,
      message: "Profile updated successfully"
    };
  },

  async getTransactionStats() {
    await delay(600);
    return {
      success: true,
      data: mockUserData.stats
    };
  }
};

// For TypeScript types
export interface UserProfile {
  name: string;
  email: string;
  stats: {
    transactions: number;
    received: number;
    sent: number;
  };
  accountInfo: {
    phoneNumber: string;
    verified: boolean;
  };
  kycVerified: boolean
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}