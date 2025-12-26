// src/services/ProfileContext.tsx
import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { apiService, UserProfile, ApiResponse } from './api';

interface ProfileContextType {
  profile: UserProfile | null;
  loading: boolean;
  error: string | null;
  fetchProfile: () => Promise<void>;
  updateProfile: (data: Partial<UserProfile>) => Promise<ApiResponse<any>>;
  refreshProfile: () => Promise<void>;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

interface ProfileProviderProps {
  children: ReactNode;
}

export const ProfileProvider: React.FC<ProfileProviderProps> = ({ children }) => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await apiService.getUserProfile();
      if (result.success && result.data) {
        setProfile(result.data);
      } else {
        setError(result.message || 'Failed to load profile');
      }
    } catch (err) {
      setError("Failed to load profile");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (updatedData: Partial<UserProfile>) => {
    try {
      const result = await apiService.updateUserProfile(updatedData);
      if (result.success) {
        // Update local state
        setProfile(prev => prev ? { ...prev, ...updatedData } : null);
      }
      return result;
    } catch (err) {
      console.error(err);
      return { success: false, message: "Update failed" };
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  return (
    <ProfileContext.Provider value={{
      profile,
      loading,
      error,
      fetchProfile,
      updateProfile,
      refreshProfile: fetchProfile
    }}>
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = (): ProfileContextType => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within ProfileProvider');
  }
  return context;
};